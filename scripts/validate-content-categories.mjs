import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, "content");

const CATEGORY_BY_TAG = new Map([
  ["algorithm", "algorithm"],
  ["troubleshooting", "troubleshooting"],
  ["paper review", "paper"],
  ["paperreview", "paper"],
  ["opensource", "opensource"],
  ["open source", "opensource"],
]);

const TITLE_RULES = [
  { category: "algorithm", pattern: /^\[(?:코딩테스트|알고리즘|coding test|algorithm)\]/i },
  { category: "troubleshooting", pattern: /^\[(?:트러블슈팅|troubleshooting)\]/i },
  { category: "paper", pattern: /^\[(?:논문리뷰|논문 리뷰|paper review)\]/i },
  { category: "opensource", pattern: /^\[(?:오픈소스 분석|open source analysis)\]/i },
];

const categories = ["algorithm", "troubleshooting", "paper", "opensource"];
const locales = [
  { locale: "ko", root: CONTENT_ROOT },
  { locale: "en", root: path.join(CONTENT_ROOT, "en") },
];

const errors = [];
const counts = {};

for (const { locale, root } of locales) {
  counts[locale] = {};
  for (const category of categories) {
    const directory = path.join(root, category);
    if (!fs.existsSync(directory)) {
      counts[locale][category] = 0;
      continue;
    }

    const files = fs.readdirSync(directory)
      .filter((file) => /\.mdx?$/.test(file))
      .sort();
    counts[locale][category] = files.length;

    for (const file of files) {
      const fullPath = path.join(directory, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const frontmatter = raw.match(/^---\\s*\\r?\\n([\\s\\S]*?)\\r?\\n---/);
      if (!frontmatter) {
        errors.push(`[${locale}] ${category}/${file}: YAML frontmatter가 없습니다.`);
        continue;
      }
      const readScalar = (key) => {
        const line = frontmatter[1].match(new RegExp(`^${key}:\\\\s*(.*)import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, "content");

const CATEGORY_BY_TAG = new Map([
  ["algorithm", "algorithm"],
  ["troubleshooting", "troubleshooting"],
  ["paper review", "paper"],
  ["paperreview", "paper"],
  ["opensource", "opensource"],
  ["open source", "opensource"],
]);

const TITLE_RULES = [
  { category: "algorithm", pattern: /^\[(?:코딩테스트|알고리즘|coding test|algorithm)\]/i },
  { category: "troubleshooting", pattern: /^\[(?:트러블슈팅|troubleshooting)\]/i },
  { category: "paper", pattern: /^\[(?:논문리뷰|논문 리뷰|paper review)\]/i },
  { category: "opensource", pattern: /^\[(?:오픈소스 분석|open source analysis)\]/i },
];

const categories = ["algorithm", "troubleshooting", "paper", "opensource"];
const locales = [
  { locale: "ko", root: CONTENT_ROOT },
  { locale: "en", root: path.join(CONTENT_ROOT, "en") },
];

const errors = [];
const counts = {};

for (const { locale, root } of locales) {
  counts[locale] = {};
  for (const category of categories) {
    const directory = path.join(root, category);
    if (!fs.existsSync(directory)) {
      counts[locale][category] = 0;
      continue;
    }

    const files = fs.readdirSync(directory)
      .filter((file) => /\.mdx?$/.test(file))
      .sort();
    counts[locale][category] = files.length;

    for (const file of files) {
, "m"));
        if (!line) return "";
        const value = line[1].trim();
        if ((value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))) {
          return value.slice(1, -1);
        }
        return value;
      };
      const title = readScalar("title") || file;
      const tag = readScalar("tag").trim().toLocaleLowerCase();
      const fromTitle = TITLE_RULES.find((rule) => rule.pattern.test(title))?.category;
      const fromTag = CATEGORY_BY_TAG.get(tag);

      if (fromTitle && fromTag && fromTitle !== fromTag) {
        errors.push(
          `[${locale}] ${category}/${file}: 제목은 ${fromTitle}, tag는 ${fromTag}로 서로 다릅니다.`
        );
        continue;
      }

      const detected = fromTitle || fromTag;
      if (detected && detected !== category) {
        errors.push(
          `[${locale}] ${category}/${file}: ${detected} 글이 ${category} 폴더에 있습니다. ` +
          `content/${locale === "en" ? "en/" : ""}${detected}/ 로 이동하세요.`
        );
      }
    }
  }
}

console.log("Content category inventory:");
for (const [locale, values] of Object.entries(counts)) {
  console.log(`- ${locale}: ${Object.entries(values).map(([key, value]) => `${key}=${value}`).join(", ")}`);
}

if (errors.length) {
  console.error(`\nFound ${errors.length} category mismatch(es):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("All category titles, tags, and directories are consistent.");
}
