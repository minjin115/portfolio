const groups = [
  {
    number: '01', title: 'Video Editing & Post-production',
    text: '장면의 흐름과 리듬을 구성하고 영상과 사운드를 완성하는 후반 작업',
    items: ['Adobe Premiere Pro', '컷 편집', '자막 편집', 'BGM 편집', '효과음', '오디오 밸런스', '시퀀스 관리'],
  },
  {
    number: '02', title: 'Shooting & Planning',
    text: '촬영과 현장 제작 경험을 바탕으로 영상의 구성과 흐름을 기획',
    items: ['카메라 촬영', '현장 제작', '스토리보드', '콘텐츠 기획'],
  },
  {
    number: '03', title: 'AI & Creative Tools',
    text: '생성형 AI를 활용한 영상 제작과 디자인 작업',
    items: ['Google Flow', 'AI 이미지·영상 제작', 'Figma', 'Adobe After Effects (학습 중)'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="container section-space" data-reveal>
      <div className="section-heading">
        <div><p className="eyebrow">03 / SKILLS & TOOLS</p><h2>A thoughtful<br /><em>toolkit.</em></h2></div>
        <p className="section-note">촬영과 편집으로 이야기를 구성하고,<br />콘텐츠의 표현을 넓히는 도구들.</p>
      </div>
      <div className="skill-groups">
        {groups.map(group => (
          <div className="skill-group" key={group.number}>
            <span className="small-index">{group.number}</span>
            <h3>{group.title}</h3>
            <p>{group.text}</p>
            <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="supporting-skills">
        <h3>보조 기술</h3>
        <ul>
          {['HTML', 'CSS', 'JavaScript', 'React', 'Git/GitHub'].map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  )
}
