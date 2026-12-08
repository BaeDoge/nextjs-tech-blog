import Link from 'next/link';
import SearchBox from '@/components/SearchBox';
import { getAllPosts, getTroubleshootingErrorGroups } from '@/lib/posts';

export const metadata = {
  title: '오류 메시지 검색 및 오류별 해결 가이드',
  description: 'Python을 비롯한 개발 환경에서 자주 만나는 오류 메시지를 검색하고, 오류 유형별 원인과 해결 글을 찾아보세요.',
  alternates: { canonical: '/errors', languages: { ko: '/errors', en: '/en/errors' } },
};

export default function ErrorHubPage() {
  const posts = getAllPosts().filter((post) => post.category === 'troubleshooting');
  const searchPosts = posts.map(({ content, ...post }) => post);
  const { groups, otherPosts, totalPosts } = getTroubleshootingErrorGroups('ko');

  return (
    <>
      <section className="error-hub-hero">
        <span className="eyebrow">TROUBLESHOOTING / ERROR GUIDE</span>
        <h1>오류 메시지로<br /><span>해결 방법 찾기</span></h1>
        <p>에러 이름이나 오류 메시지를 그대로 검색해 보세요. 본문에 등장하는 예외 메시지까지 찾아 관련 원인과 해결 방법을 연결합니다.</p>
        <div className="error-hub-search"><SearchBox posts={searchPosts} /></div>
        <div className="error-hub-meta"><span>{totalPosts}개의 트러블슈팅 글</span><span>오류 유형별로 정리한 지식 허브</span></div>
      </section>

      <section className="error-hub-howto">
        <h2>검색할 때는 이렇게 해보세요</h2>
        <ol>
          <li><strong>오류 이름부터 검색</strong><span>예: ModuleNotFoundError, IndexError</span></li>
          <li><strong>가능하면 메시지 전문 입력</strong><span>예: No module named 'pandas'</span></li>
          <li><strong>검색 결과에서 실행 환경 확인</strong><span>Python 버전, 운영체제, 설치 방식이 같은지 살펴보세요.</span></li>
        </ol>
      </section>

      <section className="error-hub-section">
        <div className="section-heading">
          <div><span className="eyebrow">BROWSE BY ERROR</span><h2>오류 유형별 해결 가이드</h2></div>
          <span className="muted">현재 공개된 게시물에서 자동으로 연결합니다.</span>
        </div>
        <nav className="error-hub-index" aria-label="오류 유형 바로가기">
          {groups.map((group) => <a href={'#' + group.id} key={group.id}>{group.title}<span>{group.posts.length}</span></a>)}
        </nav>
        <div className="error-group-grid">
          {groups.map((group) => (
            <section className="error-group-card" id={group.id} key={group.id}>
              <div className="error-group-card-head">
                <span className="error-group-count">{group.posts.length}개 글</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className="error-group-examples">
                {group.examples.map((example) => <code key={example}>{example}</code>)}
              </div>
              <div className="error-group-posts">
                {group.posts.slice(0, 5).map((post) => (
                  <Link href={'/troubleshooting/' + post.slug} key={post.slug}>
                    <strong>{post.title}</strong>
                    <small>{post.publishedAt} · {post.readingMinutes}분 읽기</small>
                  </Link>
                ))}
              </div>
              {group.posts.length > 5 && <Link className="error-group-more" href="/category/troubleshooting">트러블슈팅 글 더 보기 ↗</Link>}
            </section>
          ))}
        </div>
      </section>

      {otherPosts.length > 0 && (
        <section className="error-hub-section error-hub-other">
          <div className="section-heading">
            <div><span className="eyebrow">MORE TROUBLESHOOTING</span><h2>기타 개발 문제</h2></div>
            <Link href="/category/troubleshooting">전체 트러블슈팅 보기 ↗</Link>
          </div>
          <div className="error-other-list">
            {otherPosts.slice(0, 8).map((post) => (
              <Link href={'/troubleshooting/' + post.slug} key={post.slug}>
                <strong>{post.title}</strong>
                <small>{post.publishedAt}</small>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
