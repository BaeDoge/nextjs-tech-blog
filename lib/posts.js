import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const SITE_URL = 'https://www.baejoon.com';

export const DEFAULT_LOCALE = 'ko';
export const SUPPORTED_LOCALES = ['ko', 'en'];

export const CATEGORIES = {
  algorithm: { label: '알고리즘', description: '문제 풀이와 핵심 알고리즘을 단계별로 정리합니다.' },
  troubleshooting: { label: '트러블슈팅', description: '개발 중 마주친 오류의 원인과 해결 과정을 기록합니다.' },
  paper: { label: '논문', description: 'AI, 소프트웨어, 컴퓨터 시스템 등 개발과 연결되는 연구를 쉽게 풀어봅니다.' },
  opensource: { label: '오픈소스 분석', description: '실제 저장소와 코드를 읽고 프로젝트의 구조와 설계 선택을 살펴봅니다.' },
};

export const EN_CATEGORIES = {
  algorithm: { label: 'Algorithms', description: 'Step-by-step explanations of coding problems, data structures, and core algorithms.' },
  troubleshooting: { label: 'Troubleshooting', description: 'Reproducible debugging notes covering errors, root causes, and practical fixes.' },
  paper: { label: 'Research Papers', description: 'Accessible explanations of research in AI, software, and computer systems.' },
  opensource: { label: 'Open Source', description: 'Codebase walkthroughs exploring project architecture and engineering decisions.' },
};

export function getCategories(locale = DEFAULT_LOCALE) {
  return locale === 'en' ? EN_CATEGORIES : CATEGORIES;
}

function contentDirectory(locale, category) {
  return locale === 'en'
    ? path.join(CONTENT_DIR, 'en', category)
    : path.join(CONTENT_DIR, category);
}

const CATEGORY_TITLE_RULES = [
  { category: 'algorithm', pattern: /^\[(?:코딩테스트|알고리즘|coding test|algorithm)\]/i },
  { category: 'troubleshooting', pattern: /^\[(?:트러블슈팅|troubleshooting)\]/i },
  { category: 'paper', pattern: /^\[(?:논문리뷰|논문 리뷰|paper review)\]/i },
  { category: 'opensource', pattern: /^\[(?:오픈소스 분석|open source analysis)\]/i },
];

const TAG_CATEGORY = new Map([
  ['algorithm', 'algorithm'],
  ['troubleshooting', 'troubleshooting'],
  ['paper review', 'paper'],
  ['paperreview', 'paper'],
  ['opensource', 'opensource'],
  ['open source', 'opensource'],
]);

function validatePostCategory({ category, title, tag, file, locale }) {
  const titleRule = CATEGORY_TITLE_RULES.find((rule) => rule.pattern.test(title));
  const tagCategory = TAG_CATEGORY.get(String(tag || '').trim().toLocaleLowerCase());

  const inferredCategory = titleRule?.category || tagCategory;
  if (!inferredCategory || inferredCategory === category) return;

  throw new Error(
    [
      '[Content category mismatch]',
      `File: content/${locale === 'en' ? 'en/' : ''}${category}/${file}`,
      `Title: ${title}`,
      `Tag: ${tag || '(missing)'}`,
      `Detected category: ${inferredCategory}`,
      `Current directory: ${category}`,
      `Move the MDX file to content/${locale === 'en' ? 'en/' : ''}${inferredCategory}/`,
    ].join('\n')
  );
}

const ERROR_LINE_PATTERN = /(?:\b[A-Z][A-Za-z]*(?:Error|Exception)\b|No module named|externally-managed-environment|certificate verify failed|not found|connection refused|timed out)/i;

function extractErrorSearchText(content) {
  const inlineCode = [...content.matchAll(/[\x60]([^\x60\r\n]{2,120})[\x60]/g)].map((match) => match[1]);
  const diagnosticLines = content
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^[-*#>]+\s*/, ''))
    .filter((line) => line && ERROR_LINE_PATTERN.test(line))
    .slice(0, 18);
  return [...new Set([...inlineCode, ...diagnosticLines])].join(' ').slice(0, 1800);
}

function readPost(category, file, locale = DEFAULT_LOCALE) {
  const fullPath = path.join(contentDirectory(locale, category), file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx?$/, '');
  const date = String(data.publishedAt || '2026-01-01');
  const categoryMap = getCategories(locale);
  const title = data.title || slug;
  const tag = data.tag || categoryMap[category]?.label || category;
  validatePostCategory({ category, title, tag, file, locale });

  return {
    slug,
    category,
    locale,
    categoryLabel: categoryMap[category]?.label || category,
    title,
    summary: data.summary || '',
    tag,
    publishedAt: date,
    updatedAt: String(data.updatedAt || date),
    coverImage: data.coverImage || `/${locale === 'en' ? 'en/' : ''}${category}/${slug}/opengraph-image`,
    content,
    errorSearchText: category === 'troubleshooting' ? extractErrorSearchText(content) : '',
    isDraft: data.draft === true || String(data.status || '').toLowerCase() === 'draft',
    readingMinutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 220)),
  };
}

export function getAllPosts(locale = DEFAULT_LOCALE) {
  if (!SUPPORTED_LOCALES.includes(locale)) return [];
  const categoryMap = getCategories(locale);
  return Object.keys(categoryMap).flatMap((category) => {
    const dir = contentDirectory(locale, category);
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir)
      .filter((file) => /\.mdx?$/.test(file))
      .map((file) => readPost(category, file, locale));
  }).filter((post) => !post.isDraft).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(category, slug, locale = DEFAULT_LOCALE) {
  if (!getCategories(locale)[category] || !/^[a-zA-Z0-9가-힣_-]+$/.test(slug)) return null;
  const file = path.join(contentDirectory(locale, category), `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const post = readPost(category, `${slug}.mdx`, locale);
  return post.isDraft ? null : post;
}

export function hasPostTranslation(category, slug) {
  return Boolean(getPost(category, slug, 'en'));
}

export function getPostPath(post, locale = post.locale || DEFAULT_LOCALE) {
  return locale === 'en'
    ? `/en/${post.category}/${post.slug}`
    : `/${post.category}/${post.slug}`;
}

export function getCategoryPath(category, locale = DEFAULT_LOCALE) {
  return locale === 'en' ? `/en/category/${category}` : `/category/${category}`;
}

const STOP_WORDS = new Set([
  '그리고', '그러나', '때문에', '통해서', '대한', '위한', '경우', '기반',
  '설명', '정리', '방법', '이해', '실제', '사용', '문제', '해결',
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'using', 'into',
]);

function postKeywords(post) {
  const text = `${post.title} ${post.summary} ${post.tag}`.toLocaleLowerCase();
  return new Set(
    (text.match(/[가-힣]{2,}|[a-z0-9+#.-]{3,}/g) || [])
      .filter((word) => !STOP_WORDS.has(word))
  );
}

export function getRelatedPosts(post, limit = 3, locale = post.locale || DEFAULT_LOCALE) {
  const targetKeywords = postKeywords(post);
  return getAllPosts(locale)
    .filter((candidate) => candidate.category !== post.category || candidate.slug !== post.slug)
    .map((candidate) => {
      const candidateKeywords = postKeywords(candidate);
      const overlap = [...targetKeywords].filter((word) => candidateKeywords.has(word)).length;
      const sameTag = candidate.tag && candidate.tag === post.tag;
      const sameCategory = candidate.category === post.category;
      const score = overlap * 2 + (sameTag ? 2 : 0) + (sameCategory ? 1 : 0);
      return { candidate, score };
    })
    .sort((a, b) => (
      b.score - a.score ||
      b.candidate.publishedAt.localeCompare(a.candidate.publishedAt)
    ))
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

const TROUBLESHOOTING_ERROR_GROUPS = [
  {
    id: 'import-errors',
    title: 'ModuleNotFoundError / ImportError',
    titleEn: 'ModuleNotFoundError / ImportError',
    description: '모듈이나 패키지를 찾지 못하거나, 모듈에서 특정 이름을 가져오지 못할 때 확인합니다.',
    descriptionEn: 'Find fixes for missing modules, packages, and names that cannot be imported.',
    examples: ['ModuleNotFoundError: No module named ...', 'ImportError: cannot import name ...'],
    examplesEn: ['ModuleNotFoundError: No module named ...', 'ImportError: cannot import name ...'],
    keywords: ['ModuleNotFoundError', 'ImportError', 'No module named', 'cannot import name'],
  },
  {
    id: 'indexerror',
    title: 'IndexError',
    titleEn: 'IndexError',
    description: '리스트나 배열에서 존재하지 않는 위치에 접근할 때 발생하는 오류입니다.',
    descriptionEn: 'Occurs when code accesses a list or array position that does not exist.',
    examples: ['IndexError: list index out of range', 'IndexError: list assignment index out of range'],
    examplesEn: ['IndexError: list index out of range'],
    keywords: ['IndexError', 'list index out of range', 'list assignment index out of range'],
  },
  {
    id: 'typeerror',
    title: 'TypeError',
    titleEn: 'TypeError',
    description: '지원하지 않는 자료형 조합이나 함수 호출 방식으로 발생하는 오류를 모았습니다.',
    descriptionEn: 'Explore errors caused by unsupported types, operations, or function calls.',
    examples: ['TypeError: ...'],
    examplesEn: ['TypeError: ...'],
    keywords: ['TypeError', 'not callable', 'not subscriptable', 'unhashable type'],
  },
  {
    id: 'valueerror',
    title: 'ValueError',
    titleEn: 'ValueError',
    description: '자료형은 맞지만 값의 형식이나 범위가 기대한 조건과 다를 때 발생합니다.',
    descriptionEn: 'Occurs when a value has the right type but an unexpected format or range.',
    examples: ['ValueError: too many values to unpack', 'ValueError: The truth value of an array is ambiguous'],
    examplesEn: ['ValueError: too many values to unpack'],
    keywords: ['ValueError', 'too many values to unpack', 'truth value of an array'],
  },
  {
    id: 'runtime-errors',
    title: 'RuntimeError',
    titleEn: 'RuntimeError',
    description: '실행 중 자료구조 변경, 런타임 상태 등으로 발생하는 오류를 확인합니다.',
    descriptionEn: 'Find runtime failures related to execution state and changing data structures.',
    examples: ['RuntimeError: dictionary changed size during iteration'],
    examplesEn: ['RuntimeError: dictionary changed size during iteration'],
    keywords: ['RuntimeError', 'dictionary changed size during iteration'],
  },
  {
    id: 'recursionerror',
    title: 'RecursionError',
    titleEn: 'RecursionError',
    description: '재귀 호출이 현재 Python 인터프리터의 재귀 깊이 제한을 초과했을 때 발생합니다.',
    descriptionEn: 'Occurs when recursive calls exceed the current Python recursion limit.',
    examples: ['RecursionError: maximum recursion depth exceeded'],
    examplesEn: ['RecursionError: maximum recursion depth exceeded'],
    keywords: ['RecursionError', 'maximum recursion depth exceeded'],
  },
  {
    id: 'indentation-errors',
    title: 'IndentationError / TabError',
    titleEn: 'IndentationError / TabError',
    description: 'Python 코드의 들여쓰기 위치가 잘못되었거나 탭과 공백이 혼용된 경우입니다.',
    descriptionEn: 'Fix unexpected indentation and inconsistent mixing of tabs and spaces.',
    examples: ['IndentationError: unexpected indent', 'TabError: inconsistent use of tabs and spaces'],
    examplesEn: ['IndentationError: unexpected indent', 'TabError: inconsistent use of tabs and spaces'],
    keywords: ['IndentationError', 'TabError', 'unexpected indent', 'unindent does not match'],
  },
  {
    id: 'unicode-errors',
    title: 'UnicodeDecodeError',
    titleEn: 'UnicodeDecodeError',
    description: '파일이나 응답 데이터를 읽을 때 문자 인코딩이 맞지 않는 경우를 다룹니다.',
    descriptionEn: 'Resolve character decoding failures caused by mismatched text encodings.',
    examples: ['UnicodeDecodeError: utf-8 codec can’t decode byte ...'],
    examplesEn: ['UnicodeDecodeError: utf-8 codec can’t decode byte ...'],
    keywords: ['UnicodeDecodeError', 'codec can not decode', 'codec can’t decode'],
  },
  {
    id: 'ssl-errors',
    title: 'SSL / Certificate errors',
    titleEn: 'SSL / Certificate errors',
    description: 'HTTPS 요청에서 인증서 검증이나 인증서 체인 문제로 연결이 실패할 때 확인합니다.',
    descriptionEn: 'Troubleshoot HTTPS requests that fail certificate or SSL verification.',
    examples: ['SSLError: CERTIFICATE_VERIFY_FAILED', 'certificate verify failed'],
    examplesEn: ['SSLError: CERTIFICATE_VERIFY_FAILED', 'certificate verify failed'],
    keywords: ['SSLError', 'CERTIFICATE_VERIFY_FAILED', 'certificate verify failed'],
  },
  {
    id: 'python-environment',
    title: 'Python 설치 및 패키지 환경',
    titleEn: 'Python and package environments',
    description: 'pip 설치 차단, 패키지 누락, Python 환경 구성 문제를 확인합니다.',
    descriptionEn: 'Find fixes for pip installation restrictions and Python environment setup.',
    examples: ['error: externally-managed-environment', 'pip: command not found'],
    examplesEn: ['error: externally-managed-environment', 'pip: command not found'],
    keywords: ['externally-managed-environment', 'PEP 668', 'pip is not recognized', 'No module named pip'],
  },
];

export function getTroubleshootingErrorGroups(locale = DEFAULT_LOCALE) {
  const posts = getAllPosts(locale).filter((post) => post.category === 'troubleshooting');
  const matchedSlugs = new Set();
  const groups = TROUBLESHOOTING_ERROR_GROUPS.map((group) => {
    const relatedPosts = posts.filter((post) => {
      const searchable = `${post.title} ${post.summary} ${post.slug} ${post.errorSearchText}`.toLocaleLowerCase();
      const matched = group.keywords.some((keyword) => searchable.includes(keyword.toLocaleLowerCase()));
      if (matched) matchedSlugs.add(post.slug);
      return matched;
    });
    return {
      id: group.id,
      title: locale === 'en' ? group.titleEn : group.title,
      description: locale === 'en' ? group.descriptionEn : group.description,
      examples: locale === 'en' ? group.examplesEn : group.examples,
      posts: relatedPosts,
    };
  }).filter((group) => group.posts.length > 0);

  return {
    groups,
    otherPosts: posts.filter((post) => !matchedSlugs.has(post.slug)),
    totalPosts: posts.length,
  };
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || SITE_URL).replace(/\/$/, '');
}
