export const metadata = {
  title: '배승호와 baejoon 소개',
  description: '배승호가 운영하는 기술 학습 공간 baejoon의 이름과 운영 방향을 소개합니다.',
  alternates: { canonical: '/about', languages: { ko: '/about', en: '/en/about' } },
};

export default function AboutPage() {
  return (
    <section className="legal-page">
      <span className="eyebrow">ABOUT BAEJOON</span>
      <h1>배우고, 이해하고, 기록합니다.</h1>
      <p className="legal-lead">
        안녕하세요. baejoon을 운영하는 배승호입니다. 실무에서는 금융 서비스 분야의 AI 기능을 개발하고
        운영하고 있으며, 개인적으로 공부한 알고리즘과 소프트웨어 기술도 이곳에 기록합니다.
        배운 내용을 정리해 다른 사람에게도 도움이 될 수 있는 형태로 나누고 싶어 이 공간을 만들었습니다.
      </p>

      <h2>왜 baejoon인가요?</h2>
      <p>
        Baekjoon Online Judge에서 알고리즘 문제를 풀며 프로그래밍의 기본기를 익혔고,
        다른 사람들의 풀이를 살펴보며 한 가지 문제에도 여러 접근 방식이 있다는 것을 배웠습니다.
        막혔던 문제를 해결하고 새로운 개념을 알아가는 과정은 개발을 계속 공부하는 데 큰 도움이 됐습니다.
      </p>
      <p>
        그때 얻은 배움과 도움에 대한 고마움을 이름에도 남기고 싶었습니다. 제 성씨인
        <strong> Bae</strong>에 Baekjoon에서 가져온 <strong>Joon</strong>을 더해
        <strong> baejoon</strong>이라는 이름을 만들었습니다. 제가 배운 것을 기록하고 다시 나누자는
        마음을 담은 이름입니다.
      </p>

      <h2>이곳에서 다루는 내용</h2>
      <ul>
        <li><strong>알고리즘:</strong> 문제 풀이, 자료구조, 접근 방식과 시간·공간 복잡도</li>
        <li><strong>트러블슈팅:</strong> 개발 중 만나는 오류의 재현 조건, 근본 원인과 해결 방법</li>
        <li><strong>논문:</strong> 연구의 문제 설정, 핵심 아이디어, 실험 결과와 한계</li>
        <li><strong>오픈소스 분석:</strong> 실제 코드와 저장소 구조를 바탕으로 살펴보는 설계와 구현</li>
      </ul>

      <h2>기록하는 원칙</h2>
      <p>
        단순히 내용을 요약하는 데서 끝나지 않고, 왜 그런 결과가 나오는지 설명하는 글을 지향합니다.
        코드 예제는 실행 가능성과 예외 상황을 확인하고, 외부 자료를 참고했다면 출처를 남기며,
        버전이나 환경에 따라 달라질 수 있는 내용은 그 조건을 구분해 기록하려고 합니다.
      </p>
      <p>
        모든 글이 완벽할 수는 없지만, 틀린 부분을 발견하면 수정하고 더 나은 설명으로 업데이트하겠습니다.
        함께 공부하고 성장하는 공간이 되었으면 합니다.
      </p>
    </section>
  );
}
