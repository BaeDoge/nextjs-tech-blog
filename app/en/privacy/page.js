export const metadata = {
  title: 'Privacy Policy',
  description: 'How baejoon handles guestbook messages, article reactions, and service information.',
  alternates: { canonical: '/en/privacy', languages: { ko: '/privacy', en: '/en/privacy' } },
};

export default function EnglishPrivacyPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">PRIVACY</span>
      <h1>Privacy Policy</h1>
      <p className="legal-lead">
        baejoon processes the information needed to operate the website and provide the guestbook.
        This policy explains what information is handled, why it is used, and how it is retained.
      </p>
      <p className="muted">Effective date: December 9, 2026</p>

      <h2>Operator and contact</h2>
      <p>Operator: Seungho Bae (배승호)</p>
      <p>Privacy inquiries and guestbook deletion requests: <a className="inline-link" href="mailto:qold0blop@gmail.com">qold0blop@gmail.com</a></p>

      <h2>Information processed and purposes</h2>
      <ul>
        <li><strong>Guestbook:</strong> The message, submission time, bottle color, and a hashed value derived from the request IP address are stored to display messages and prevent spam or repeated submissions.</li>
        <li><strong>Article reactions:</strong> A selected reaction is stored in the current browser's localStorage. This selection is not sent to the website server.</li>
        <li><strong>Service access information:</strong> Website hosting and database providers may process technical logs related to access, errors, and security.</li>
      </ul>

      <h2>Guestbook visibility and retention</h2>
      <p>Guestbook messages are public and can be read by other visitors. Message content, display information, and the IP hash used for spam prevention remain in the database until deleted by the operator. To request deletion of a message you posted, email the address above and include the message and approximate submission date.</p>
      <p>The website does not store the original IP address as guestbook data. It stores a SHA-256 hash derived from the request IP address and server configuration values, and uses that hash to limit repeated submissions within a short period.</p>

      <h2>Service providers</h2>
      <p>The website is hosted by Vercel, and guestbook data is stored in a Supabase database. These providers may process technical information required to deliver, secure, and maintain their services under their respective policies and configurations.</p>

      <h2>Cookies and browser storage</h2>
      <p>Article reaction selections use the browser's localStorage. Clearing browser storage also clears the saved selection. The website does not currently display third-party advertisements.</p>

      <h2>Privacy requests</h2>
      <p>For requests concerning information submitted through the guestbook, including deletion requests, contact the operator by email. The operator will review the request and reply with the outcome.</p>
    </section>
  );
}
