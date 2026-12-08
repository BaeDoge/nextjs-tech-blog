export const metadata = {
  title: '문의 및 수정 제안',
  description: 'baejoon 콘텐츠 오류, 수정 제안 및 협업 문의 안내',
  alternates: { canonical: '/contact', languages: { ko: '/contact', en: '/en/contact' } },
};

export default function ContactPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">CONTACT</span>
      <h1>문의 및 수정 제안</h1>
      <p className="legal-lead">
        글의 오류나 코드 개선 제안, 출처 및 라이선스 관련 문의, 협업 제안을 환영합니다.
      </p>
      <h2>이메일 문의</h2>
      <p><a className="inline-link" href="mailto:qold0blop@gmail.com">qold0blop@gmail.com ↗</a></p>
      <p>게시글에 관한 문의라면 글 제목과 주소, 문제가 되는 부분을 함께 보내주세요. 오류를 재현할 수 있는 코드나 실행 환경을 덧붙여 주시면 내용을 확인하는 데 도움이 됩니다.</p>
      <p>이메일에는 비밀번호, 인증 정보 등 공개하면 안 되는 정보나 불필요한 개인정보를 포함하지 말아주세요.</p>
    </section>
  );
}
