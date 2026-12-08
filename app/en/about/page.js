export const metadata = {
  title: 'About Seungho Bae and baejoon',
  description: 'Meet Seungho Bae and learn about the story and purpose behind baejoon.',
  alternates: { canonical: '/en/about', languages: { ko: '/about', en: '/en/about' } },
};

export default function EnglishAboutPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">ABOUT BAEJOON</span>
      <h1>Learn, understand, and share.</h1>
      <p className="legal-lead">
        Hello, I am Seungho Bae, the person behind baejoon. I work on building and operating AI
        features for financial services, and use this space to document what I learn about algorithms
        and software engineering. I created it to organize useful lessons and share them with others.
      </p>

      <h2>Why the name baejoon?</h2>
      <p>
        Baekjoon Online Judge was an important part of my learning journey. Solving its algorithm
        problems helped me build programming fundamentals, while reading other solutions showed me
        that the same problem can be approached in different ways. Working through a difficult
        problem and discovering a new idea gave me a lot to learn from.
      </p>
      <p>
        I wanted the name of this site to carry my appreciation for that experience. I combined
        <strong> Bae</strong>, my family name, with <strong>Joon</strong>, taken from Baekjoon,
        to create <strong> baejoon</strong>. The name reflects a simple idea: keep a record of what
        I learn and share it with others.
      </p>

      <h2>What you will find here</h2>
      <ul>
        <li><strong>Algorithms:</strong> problem solving, data structures, approaches, and complexity analysis</li>
        <li><strong>Troubleshooting:</strong> reproduction steps, root causes, and practical fixes for development issues</li>
        <li><strong>Research papers:</strong> research questions, key ideas, results, and limitations</li>
        <li><strong>Open-source analysis:</strong> architecture and implementation explained through real repositories and source code</li>
      </ul>

      <h2>How I approach these notes</h2>
      <p>
        I aim to go beyond summaries and explain why a result occurs. Code examples should be checked
        for reproducibility and edge cases, external references should be credited, and details that
        depend on versions or environments should be presented with those conditions.
      </p>
      <p>
        No article is perfect, but I will correct mistakes and improve explanations as I find better
        information. I hope this becomes a place where we can keep learning together.
      </p>
    </section>
  );
}
