export const metadata = {
  title: '개인정보 처리방침',
  description: 'baejoon의 방명록, 게시글 반응 및 서비스 이용 정보 처리 안내',
  alternates: { canonical: '/privacy', languages: { ko: '/privacy', en: '/en/privacy' } },
};

export default function PrivacyPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">PRIVACY</span>
      <h1>개인정보 처리방침</h1>
      <p className="legal-lead">
        baejoon은 사이트 운영과 방명록 제공에 필요한 정보를 처리합니다. 이 페이지에서는 어떤 정보가
        처리되는지, 이용 목적과 보관 방법은 무엇인지 안내합니다.
      </p>
      <p className="muted">시행일: 2026년 12월 9일</p>

      <h2>운영자 및 문의</h2>
      <p>운영자: 배승호</p>
      <p>개인정보 관련 문의 및 방명록 삭제 요청: <a className="inline-link" href="mailto:qold0blop@gmail.com">qold0blop@gmail.com</a></p>

      <h2>처리하는 정보와 이용 목적</h2>
      <ul>
        <li><strong>방명록:</strong> 작성한 쪽지 내용, 작성 시각, 유리병 색상, 요청 IP를 해시 처리한 값이 저장됩니다. 쪽지 공개, 표시 및 스팸·반복 등록 방지에 사용합니다.</li>
        <li><strong>게시글 반응:</strong> 선택한 반응은 현재 브라우저의 localStorage에 저장됩니다. 이 선택 정보는 사이트 서버로 전송되지 않습니다.</li>
        <li><strong>서비스 접속 정보:</strong> 사이트 호스팅 및 데이터베이스 운영 과정에서 서비스 제공자가 접속·오류·보안 관련 로그를 처리할 수 있습니다.</li>
      </ul>

      <h2>방명록 공개 및 보관</h2>
      <p>방명록에 등록한 쪽지는 다른 방문자에게 공개됩니다. 방명록 내용과 표시 정보, 스팸 방지를 위한 IP 해시값은 운영자가 삭제할 때까지 데이터베이스에 보관됩니다. 본인이 작성한 쪽지의 삭제를 요청하려면 위 이메일로 쪽지 내용과 대략적인 작성 시점을 알려주세요.</p>
      <p>사이트는 원본 IP 주소를 방명록 데이터로 저장하지 않습니다. 요청 IP를 서버 설정값 등을 포함해 SHA-256 해시 처리한 값으로 저장하고, 짧은 시간 내 반복 등록을 제한하는 데 사용합니다.</p>

      <h2>서비스 제공 업체</h2>
      <p>사이트는 Vercel을 통해 호스팅되며, 방명록 데이터는 Supabase 데이터베이스에 저장됩니다. 각 서비스 제공자는 서비스 제공, 보안 및 장애 대응을 위해 필요한 기술 정보를 자체 정책과 설정에 따라 처리할 수 있습니다.</p>

      <h2>쿠키 및 브라우저 저장소</h2>
      <p>게시글 반응 선택에는 브라우저의 localStorage를 사용합니다. 브라우저 저장 데이터를 삭제하면 선택한 반응도 함께 삭제됩니다. 현재 사이트는 제3자 광고를 게재하지 않습니다.</p>

      <h2>정보 관련 요청</h2>
      <p>방명록에 작성한 정보의 삭제 등 개인정보 관련 요청은 운영 이메일로 보내주세요. 요청 내용을 확인한 뒤 처리 가능 여부와 결과를 회신하겠습니다.</p>
    </section>
  );
}
