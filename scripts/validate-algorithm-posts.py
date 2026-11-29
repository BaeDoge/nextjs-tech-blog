from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RUNNER_REPO = ROOT / ".algorithm-runner"
sys.path.insert(0, str(RUNNER_REPO))

try:
    from verify.algorithm_runtime import (
        parse_algorithm_test_manifest,
        validate_and_run_algorithm_tests,
    )
except ImportError as exc:
    raise SystemExit(
        "Could not import the shared algorithm runtime validator. "
        "The CI workflow must check out BaeDoge/python-issue-crawler into .algorithm-runner."
    ) from exc


FRONT_MATTER_RE = re.compile(r"\A---\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$)")
HEADING_RE = re.compile(r"^\s{0,3}##\s+(.+?)\s*$")
BACKTICK = chr(96)
OPEN_FENCE_RE = re.compile(
    r"^\s{0,3}(" + re.escape(BACKTICK * 3) + r"+|~{3,})"
)


def split_front_matter(raw: str) -> str:
    return FRONT_MATTER_RE.sub("", raw, count=1)


def extract_sections(markdown: str) -> dict[str, str]:
    """Extract H2 sections without treating headings inside fences as headings."""
    sections: dict[str, str] = {}
    current: str | None = None
    buffer: list[str] = []
    fence_char: str | None = None
    fence_length = 0

    def flush() -> None:
        if current is not None:
            sections[current] = "\n".join(buffer).strip()

    for line in markdown.splitlines():
        stripped = line.strip()

        if fence_char is not None:
            closing = re.match(
                r"^(" + re.escape(BACKTICK * 3) + r"+|~+)\s*$",
                stripped,
            )
            if (
                closing
                and closing.group(1)[0] == fence_char
                and len(closing.group(1)) >= fence_length
            ):
                fence_char = None
                fence_length = 0
            if current is not None:
                buffer.append(line)
            continue

        opening = OPEN_FENCE_RE.match(line)
        if opening:
            marker = opening.group(1)
            fence_char = marker[0]
            fence_length = len(marker)
            if current is not None:
                buffer.append(line)
            continue

        heading = HEADING_RE.match(line)
        if heading:
            flush()
            current = heading.group(1).strip()
            buffer = []
            continue

        if current is not None:
            buffer.append(line)

    flush()
    return sections


def main() -> int:
    article_dir = ROOT / "content" / "algorithm"
    articles = sorted(article_dir.glob("*.mdx"))
    manifested = 0
    validated_cases = 0
    failures: list[str] = []

    for path in articles:
        raw = path.read_text(encoding="utf-8")
        body = split_front_matter(raw)
        if "{/* ALGORITHM_TESTS" not in body and "<!-- ALGORITHM_TESTS" not in body:
            continue

        manifested += 1
        sections = extract_sections(body)

        if any("ALGORITHM_TESTS" in section for section in sections.values()):
            failures.append(
                f"{path.relative_to(ROOT)}: hidden test manifest leaked into article sections"
            )
            continue

        specs, manifest_issues = parse_algorithm_test_manifest(body, sections)
        if manifest_issues:
            failures.extend(
                f"{path.relative_to(ROOT)}: {issue}" for issue in manifest_issues
            )
            continue

        validated_cases += sum(len(spec.cases) for spec in specs)
        runtime_issues = validate_and_run_algorithm_tests(body, sections)
        if runtime_issues:
            failures.extend(
                f"{path.relative_to(ROOT)}: {issue}" for issue in runtime_issues
            )

    if manifested == 0:
        print("No ALGORITHM_TESTS manifests were found.")
        return 1

    print(
        f"Validated {manifested} algorithm posts and {validated_cases} test cases "
        "with the shared runtime checker."
    )

    if failures:
        print(f"\n{len(failures)} validation issue(s):")
        for issue in failures:
            print(f"- {issue}")
        return 1

    print("All manifested algorithm solutions passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
