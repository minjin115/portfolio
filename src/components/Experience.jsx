const entries = [
  {
    category: 'Work Experience',
    name: '래즐',
    dates: '2025.03–2025.05',
    summary: '주얼리 숏폼 콘텐츠 촬영 및 편집',
    detail: '실제 촬영 소스를 활용한 컷 편집, 자막, 배경음악 작업',
  },
  {
    category: 'Education',
    name: '동아방송예술대학교',
    dates: '2022.03–2025.02',
    summary: '방송기술계열 제작전공 졸업',
    detail: '영상 촬영 및 방송 현장 제작 경험',
  },
  {
    category: 'Training',
    name: 'MBC아카데미',
    dates: '2026.07.21–2027.01.06',
    summary: '생성형 AI 영상 및 웹퍼블리싱·프론트엔드 교육',
    detail: '현재 수강 중',
  },
]

export default function Experience() {
  return (
    <section className="experience container" aria-labelledby="experience-title" data-reveal>
      <h2 id="experience-title">Experience <em>&amp; Education</em></h2>
      <ul className="experience-list">
        {entries.map(entry => (
          <li key={entry.category}>
            <span className="eyebrow">{entry.category}</span>
            <h3>{entry.name}</h3>
            <p className="experience-dates">{entry.dates}</p>
            <p>{entry.summary}</p>
            <p>{entry.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
