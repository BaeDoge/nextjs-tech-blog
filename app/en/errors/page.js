import Link from 'next/link';
import SearchBox from '@/components/SearchBox';
import { getAllPosts, getTroubleshootingErrorGroups } from '@/lib/posts';

export const metadata = {
  title: 'Search error messages and troubleshooting guides',
  description: 'Search exact error messages and browse troubleshooting articles by error type.',
  robots: getAllPosts('en').some((post) => post.category === 'troubleshooting')
    ? { index: true, follow: true }
    : { index: false, follow: true },
  alternates: { canonical: '/en/errors', languages: { ko: '/errors', en: '/en/errors' } },
};

export default function EnglishErrorHubPage() {
  const posts = getAllPosts('en').filter((post) => post.category === 'troubleshooting');
  const searchPosts = posts.map(({ content, ...post }) => post);
  const { groups, otherPosts, totalPosts } = getTroubleshootingErrorGroups('en');

  return (
    <>
      <section className="error-hub-hero">
        <span className="eyebrow">TROUBLESHOOTING / ERROR GUIDE</span>
        <h1>Find a fix by<br /><span>searching the error</span></h1>
        <p>Search an error name or paste the message as it appears. The search also checks error examples mentioned inside article content.</p>
        <div className="error-hub-search"><SearchBox posts={searchPosts} /></div>
        <div className="error-hub-meta"><span>{totalPosts} troubleshooting articles</span><span>Browse by error type</span></div>
      </section>

      <section className="error-hub-howto">
        <h2>How to search</h2>
        <ol>
          <li><strong>Start with the error name</strong><span>For example: ModuleNotFoundError or IndexError</span></li>
          <li><strong>Paste the full message when possible</strong><span>For example: No module named 'pandas'</span></li>
          <li><strong>Check the environment</strong><span>Compare the Python version, operating system, and installation method.</span></li>
        </ol>
      </section>

      <section className="error-hub-section">
        <div className="section-heading">
          <div><span className="eyebrow">BROWSE BY ERROR</span><h2>Guides by error type</h2></div>
          <span className="muted">Groups are generated from currently published articles.</span>
        </div>
        <nav className="error-hub-index" aria-label="Jump to an error type">
          {groups.map((group) => <a href={'#' + group.id} key={group.id}>{group.title}<span>{group.posts.length}</span></a>)}
        </nav>
        <div className="error-group-grid">
          {groups.map((group) => (
            <section className="error-group-card" id={group.id} key={group.id}>
              <div className="error-group-card-head">
                <span className="error-group-count">{group.posts.length} articles</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className="error-group-examples">
                {group.examples.map((example) => <code key={example}>{example}</code>)}
              </div>
              <div className="error-group-posts">
                {group.posts.slice(0, 5).map((post) => (
                  <Link href={'/en/troubleshooting/' + post.slug} key={post.slug}>
                    <strong>{post.title}</strong>
                    <small>{post.publishedAt} · {post.readingMinutes} min read</small>
                  </Link>
                ))}
              </div>
              {group.posts.length > 5 && <Link className="error-group-more" href="/en/category/troubleshooting">More troubleshooting articles ↗</Link>}
            </section>
          ))}
        </div>
      </section>

      {otherPosts.length > 0 && (
        <section className="error-hub-section error-hub-other">
          <div className="section-heading">
            <div><span className="eyebrow">MORE TROUBLESHOOTING</span><h2>Other development issues</h2></div>
            <Link href="/en/category/troubleshooting">Browse all troubleshooting ↗</Link>
          </div>
          <div className="error-other-list">
            {otherPosts.slice(0, 8).map((post) => (
              <Link href={'/en/troubleshooting/' + post.slug} key={post.slug}>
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
