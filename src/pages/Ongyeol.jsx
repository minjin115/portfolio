import Header from '../components/Header'
import { assetUrl, scenes, decisions } from '../data/ongyeol'
import './Ongyeol.css'

export default function Ongyeol() {
  return <>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main').focus()
    }}>본문 바로가기</a>
    <Header />
    <main id="main" className="ongyeol" tabIndex={-1}>
      <section className="container og-opening">
        <a className="og-back" href="#work">← Back to Works</a>
        <p className="eyebrow">03 / SKINCARE · TEAM PROJECT</p>
        <h1 id="ongyeol-title" tabIndex={-1}>ONGYEOL <span>— Brand Film</span></h1>
        <p className="og-lead">자연에서 찾고, 과학으로 완성하다</p>
        <p>숲에서 발견한 원료가 연구실을 거쳐 온결의 스킨케어 제품이 되는 과정을 담은 브랜드 필름입니다.</p>
        <video controls playsInline preload="metadata" aria-label="온결 브랜드 필름"
          poster={assetUrl('ongyeol-forest.jpg')} src={assetUrl('ongyeol-brand-film.mp4')} />
        <div className="og-meta">
          <span>약 50.2초 · 1280 × 558 · 24 fps</span>
          <a href={assetUrl('ongyeol-brand-film.mp4')}>원본 영상 보기 ↗</a>
        </div>
      </section>
      <section className="og-blue">
        <div className="container og-section og-grid">
          <div>
            <p className="eyebrow">PROJECT OVERVIEW</p>
            <h2>Nature, <em>Refined.</em></h2>
            <p>자연 원료와 과학적 연구라는 브랜드의 두 가지 키워드를 하나의 이야기로 연결했습니다.</p>
          </div>
          <div>
            <h3>팀 공동 제작</h3>
            <p>팀원들과 장면 구성과 생성된 소스를 검토했습니다. 다빈 팀원이 제작 이미지를 바탕으로 Google Flow에서 영상을 생성했습니다.</p>
            <h3>개인 역할 · 브랜드 필름 편집</h3>
            <p>영상에 필요한 이미지를 제작하고 수정했습니다. 장면 구성을 함께 검토하고 컷의 순서와 연결을 다듬어 최종 영상을 편집했습니다.</p>
          </div>
        </div>
      </section>
      <section className="container og-section">
        <h2>Concept <em>&amp; Storyboard</em></h2>
        <p>Nature → Ingredients → Science → Brand</p>
        <div className="og-grid">
          {scenes.map(scene => (
            <figure key={scene.file}>
              <img src={assetUrl(scene.file)} width="1280" height="558" loading="lazy" alt={scene.alt} />
              <figcaption>
                <h3>{scene.title} <small>{scene.time}</small></h3>
                <p>{scene.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="og-blue">
        <div className="container og-section og-grid">
          <div>
            <p className="eyebrow">PROBLEM &amp; SOLUTION</p>
            <h2>Editing <em>Process</em></h2>
          </div>
          <div>
            {decisions.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="container og-section og-grid">
        <img src={assetUrl('ongyeol-logo.jpg')} loading="lazy" width="1280" height="558" alt="온결 브랜드 필름의 마지막 로고 장면" />
        <div>
          <h2>Project <em>Notes</em></h2>
          <div className="og-links">
            <a href="https://app.notion.com/p/3e30916e207f80e28c9adf7a081caf41" target="_blank" rel="noopener noreferrer">영상 기획안 ↗</a>
            <a href="https://app.notion.com/p/3ea0916e207f80b4b712c7734121b69d" target="_blank" rel="noopener noreferrer">작업 기록 ↗</a>
          </div>
          <a className="round-link" href="#work">Back to Works <span aria-hidden="true">↖</span></a>
        </div>
      </section>
    </main>
    <footer className="container footer"><a className="logo" href="#home">MINJIN.</a><p>Soft Blue, Bold Ideas.</p><a href="#work">Video Works ↗</a></footer>
  </>
}
