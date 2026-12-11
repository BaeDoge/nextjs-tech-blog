"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchBox from './SearchBox';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header({ posts, englishPosts }) {
  const pathname = usePathname() || '/';
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const labels = isEnglish
    ? { tagline: 'Notes on learning and building', algorithm: 'Algorithms', troubleshooting: 'Troubleshooting', errors: 'Error guides', paper: 'Papers', opensource: 'Open source', lab: 'Playground', about: 'About' }
    : { tagline: '개발과 기술을 함께 공부하는 기록', algorithm: '알고리즘', troubleshooting: '트러블슈팅', errors: '오류 가이드', paper: '논문', opensource: '오픈소스 분석', lab: '실습실', about: '소개' };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href={isEnglish ? '/en' : '/'} className="brand" aria-label={isEnglish ? 'baejoon home' : 'baejoon 홈'}>
          <span className="brand-mark">&lt;/&gt;</span>
          <span>baejoon<small>{labels.tagline}</small></span>
        </Link>
        <nav aria-label={isEnglish ? 'Main navigation' : '주 메뉴'}>
          <Link href={(isEnglish ? '/en/category/algorithm' : '/category/algorithm')}>{labels.algorithm}</Link>
          <Link href={(isEnglish ? '/en/category/troubleshooting' : '/category/troubleshooting')}>{labels.troubleshooting}</Link>
          <Link href={isEnglish ? '/en/errors' : '/errors'}>{labels.errors}</Link>
          <Link href={(isEnglish ? '/en/category/paper' : '/category/paper')}>{labels.paper}</Link>
          <Link href={(isEnglish ? '/en/category/opensource' : '/category/opensource')}>{labels.opensource}</Link>
          <Link href={isEnglish ? '/en/lab' : '/lab'}>{labels.lab}</Link>
          <Link href={isEnglish ? '/en/about' : '/about'}>{labels.about}</Link>
        </nav>
        <SearchBox posts={posts} englishPosts={englishPosts} compact />
        <LanguageSwitcher />
      </div>
    </header>
  );
}
