import { useState } from 'react'

const screens = [
  { file: 'home.png', label: '메인 홈', alt: '온결 홈페이지의 상단 메뉴와 백목이 수분 농축 앰플 배너' },
  { file: 'review.png', label: '제품 리뷰', alt: '백목이 수분 농축 앰플의 고객 평점과 포토리뷰 모아보기' },
]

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

export function AdditionalExperience() {
  const [screen, setScreen] = useState(screens[0])
  return (
    <section className="additional-experience container" data-reveal aria-labelledby="additional-title">
      <p className="eyebrow">03 / ADDITIONAL EXPERIENCE</p>
      <h2 id="additional-title">Additional <em>Experience</em></h2>
      <article className="website-card">
        <div>
          <img src={`${import.meta.env.BASE_URL}projects/ongyeol-website/${screen.file}`}
            alt={screen.alt} width="1440" height="950" loading="lazy" />
          <div className="website-screens" role="group" aria-label="온결 웹사이트 화면 선택">
            {screens.map(item => (
              <button key={item.file} type="button" aria-pressed={screen === item}
                onClick={() => setScreen(item)}>{item.label}</button>
            ))}
          </div>
        </div>
        <div>
          <h3>ONGYEOL — Skincare Website</h3>
          <p>React 기반 스킨케어 쇼핑몰 팀 프로젝트</p>
          <h4>개인 담당 역할</h4>
          <ul className="website-tasks">
            <li>메인 홈페이지 제작 및 스킨가이드 화면 연동</li>
            <li>주문서 작성부터 결제, 주문 완료까지 화면과 기능 연결</li>
            <li>제품 리뷰·포토리뷰 기능과 리뷰 작성 모달, 필터, 페이지네이션 구현</li>
            <li>PC·태블릿·모바일 반응형 화면 구현</li>
          </ul>
          <ul className="tags" aria-label="사용 기술">
            {['React', 'HTML', 'CSS', 'JavaScript', 'Figma'].map(tool => <li key={tool}>{tool}</li>)}
          </ul>
          <div className="website-links">
            <a href="https://uiwhinabe.github.io/ONGYEOL/" target="_blank" rel="noopener noreferrer">
              웹사이트 보기 <span aria-hidden="true">↗</span>
            </a>
            <a href="https://app.notion.com/p/3d50916e207f803bb666dad29d471674" target="_blank" rel="noopener noreferrer">
              웹사이트 제작 기록 보기 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </section>
  )
}
