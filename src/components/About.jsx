const areas = [
  ['01', 'Video Editing', '컷 편집 · 장면 구성 · 자막 · BGM'],
  ['02', 'Sound & Motion', '효과음 · 오디오 밸런스 · 엔딩 모션'],
  ['03', 'Collaboration', '영상 소스 취합 · 시퀀스 관리 · 협업'],
]

export default function About() {
  return (
    <section id="about" className="container section-space about" data-reveal>
      <p className="eyebrow">01 / ABOUT ME</p>
      <div className="about-intro">
        <h2>From Shooting<br /><em>to Editing.</em></h2>
        <div className="about-copy">
          <p>동아방송예술대학교 방송기술계열 제작전공에서 촬영과 현장 제작을 경험하며 영상 제작의 전반적인 과정을 배웠습니다. 이후 장면의 흐름과 리듬을 완성하는 편집에 흥미를 느껴 영상편집을 중심으로 경험을 쌓아왔습니다.</p>
          <p>주얼리 숏폼 콘텐츠에서는 촬영과 컷 편집, 자막 및 배경음악 작업을 진행했습니다. 생성형 AI 공익광고 ‘HUMANE’에서는 메인 영상과 숏폼의 <strong>전체 후반 편집을 전담</strong>하며 컷 구성, 사운드 디자인, 엔딩 모션그래픽까지 수행했습니다.</p>
          <p>또한 스킨케어 브랜드 ‘ONGYEOL’의 브랜드 필름을 팀원들과 공동 제작하며 <strong>영상에 필요한 이미지 제작과 장면 검토, 편집</strong>을 담당했습니다. 다양한 영상 제작 경험을 바탕으로 메시지와 감정이 자연스럽게 전달되는 영상을 만드는 편집자로 성장하고자 합니다.</p>
        </div>
      </div>
      <div className="capabilities">
        {areas.map(([number, title, text]) => (
          <div key={number}>
            <span className="small-index">{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
