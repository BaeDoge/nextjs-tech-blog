"use client";

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function normalizeSearchText(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[`"'“”]/g, ' ')
    .replace(/[^a-z0-9가-힣+#]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getMatchScore(post, query) {
  const title = normalizeSearchText(post.title);
  const summary = normalizeSearchText(post.summary);
  const slug = normalizeSearchText(post.slug);
  const errors = normalizeSearchText(post.errorSearchText);
  const allText = normalizeSearchText([
    post.title,
    post.summary,
    post.tag,
    post.categoryLabel,
    post.slug,
    post.errorSearchText,
  ].join(' '));

  if (title.includes(query)) return 100;
  if (errors.includes(query)) return 90;
  if (slug.includes(query)) return 80;
  if (summary.includes(query)) return 70;
  if (allText.includes(query)) return 60;

  const terms = query.split(' ').filter(Boolean);
  if (!terms.length) return 0;
  const matchedTerms = terms.filter((term) => allText.includes(term)).length;
  return matchedTerms === terms.length ? 45 : 0;
}

export default function SearchBox({ posts = [], englishPosts, compact = false }) {
  const [query, setQuery] = useState('');
  const pathname = usePathname() || '/';
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const localePosts = isEnglish ? (englishPosts || posts) : posts;
  const searchablePosts = useMemo(
    () => localePosts.map(({ category, slug, title, summary, tag, categoryLabel, publishedAt, errorSearchText }) => ({
      category, slug, title, summary, tag, categoryLabel, publishedAt, errorSearchText,
    })),
    [localePosts]
  );

  const normalizedQuery = normalizeSearchText(query);
  const results = useMemo(() => {
    if (!normalizedQuery) return [];
    return searchablePosts
      .map((post) => ({ post, score: getMatchScore(post, normalizedQuery) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => (
        b.score - a.score ||
        b.post.publishedAt.localeCompare(a.post.publishedAt)
      ))
      .slice(0, 8)
      .map(({ post }) => post);
  }, [normalizedQuery, searchablePosts]);

  const labels = isEnglish
    ? {
        label: 'Search articles and error messages',
        placeholder: 'Search an exact error message, e.g. ModuleNotFoundError...',
        empty: 'No matching articles. Try the error name or a shorter phrase.',
        errorMatch: 'Error message match',
        titleMatch: 'Title and summary match',
        guide: 'Browse error guides',
      }
    : {
        label: '오류 메시지 및 게시글 검색',
        placeholder: '오류 메시지를 그대로 입력해 보세요. 예: ModuleNotFoundError',
        empty: '검색 결과가 없습니다. 오류명이나 짧은 문장으로 다시 검색해 보세요.',
        errorMatch: '본문 오류 메시지 일치',
        titleMatch: '제목 및 설명 일치',
        guide: '오류 유형별로 찾아보기',
      };
  const prefix = isEnglish ? '/en' : '';

  return (
    <div className={"search-wrap " + (compact ? 'search-compact' : '')}>
      <label className="sr-only" htmlFor={compact ? 'site-search-header' : 'site-search-home'}>{labels.label}</label>
      <div className="search-input-wrap">
        <span aria-hidden="true">⌕</span>
        <input
          id={compact ? 'site-search-header' : 'site-search-home'}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels.placeholder}
          autoComplete="off"
          aria-expanded={Boolean(query.trim())}
          aria-controls={compact ? 'search-results-header' : 'search-results-home'}
          aria-autocomplete="list"
        />
      </div>
      {query.trim() && (
        <div id={compact ? 'search-results-header' : 'search-results-home'} className="search-results" role="listbox">
          {results.length ? results.map((post) => {
            const errorMatch = normalizeSearchText(post.errorSearchText).includes(normalizedQuery);
            return (
              <Link
                key={post.category + '/' + post.slug}
                href={prefix + '/' + post.category + '/' + post.slug}
                onClick={() => setQuery('')}
                role="option"
              >
                <strong>{post.title}</strong>
                <small>{post.categoryLabel} · {post.publishedAt} · {errorMatch ? labels.errorMatch : labels.titleMatch}</small>
              </Link>
            );
          }) : <p>{labels.empty}</p>}
          <Link className="search-results-guide" href={prefix + '/errors'} onClick={() => setQuery('')}>
            {labels.guide} ↗
          </Link>
        </div>
      )}
    </div>
  );
}
