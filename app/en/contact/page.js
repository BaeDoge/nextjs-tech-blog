export const metadata = {
  title: 'Contact and corrections',
  description: 'Contact baejoon about article corrections, code suggestions, sources, or collaboration.',
  alternates: { canonical: '/en/contact', languages: { ko: '/contact', en: '/en/contact' } },
};

export default function EnglishContactPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">CONTACT</span>
      <h1>Questions, corrections, and suggestions</h1>
      <p className="legal-lead">
        Questions about an article, code improvements, source or licensing concerns, and collaboration
        proposals are welcome.
      </p>
      <h2>Email</h2>
      <p><a className="inline-link" href="mailto:qold0blop@gmail.com">qold0blop@gmail.com ↗</a></p>
      <p>For an article-related question, include its title and URL and point out the relevant passage. A reproducible example and details about your environment can make it easier to investigate.</p>
      <p>Please do not include passwords, credentials, or personal information that is not needed to answer your inquiry.</p>
    </section>
  );
}
