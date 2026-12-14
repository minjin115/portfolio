import Header from '../components/Header'
import { videos, overview, process, cases, captures } from '../data/humane'
import './JewelryShorts.css'
import './Humane.css'

function EditingSection({ title, items, tinted }) {
  return (
    <section className={tinted ? 'js-tinted' : undefined}>
      <div className="container js-section hm-split">
        <h2>{title}</h2>
        <div>
          {items.map(([heading, description], index) => (
            <article className="hm-step" key={heading}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h3>{heading}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Humane() {
  const images = captures.filter(image => image.path)
  return <>
    <a className="skip-link" href="#/work/humane" onClick={event => {
      event.preventDefault()
      document.getElementById('main').focus()
    }}>본문 바로가기</a>
    <Header />
    <main id="main" className="humane" tabIndex={-1}>
      <section className="container js-hero">
        <a className="js-back" href="#work">← Back to Works</a>
        <p className="eyebrow">02 / GENERATIVE AI CAMPAIGN</p>
        <h1 id="humane-title" tabIndex={-1}>HUMANE<span>.</span></h1>
        <p className="hm-lead">사회가 요구하는 완벽함을 하나씩 구매할수록 자신의 개성을 잃어가는 이야기.</p>
        <p>생성형 AI 공익광고 캠페인 · 5인 팀 프로젝트 · 메인 영상 및 숏폼 전체 편집 전담</p>
        <div className="hm-videos">
          {videos.map(video => (
            <figure key={video.id}>
              <iframe title={`HUMANE ${video.label}`} src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                style={{ aspectRatio: video.ratio.replace(':', '/') }}
                allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              <figcaption>
                <a href={video.url} target="_blank" rel="noreferrer">{video.label} · YouTube ↗</a>
                <span>{video.size} · {video.ratio} · {video.time}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="js-tinted">
        <div className="container js-section js-overview">
          <div>
            <h2>Project <em>Overview</em></h2>
            <dl>{overview.map(([label, value]) => value && (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
          </div>
          <div>
            <h2>My <em>Role</em></h2>
            <h3>팀 공동 작업</h3>
            <p>다섯 명이 구간을 나누어 생성형 AI로 캠페인에 필요한 이미지와 영상을 제작했습니다.</p>
            <h3>개인 제작 및 편집 전담</h3>
            <p>공통 오프닝과 1층 감정 매장의 스토리보드를 작성하고 AI 이미지와 영상을 제작했습니다.</p>
            <p>팀원들이 만든 2~5층 소스를 취합한 뒤 메인 영상과 숏폼 두 편의 컷 편집, 사운드, 엔딩 작업을 모두 맡았습니다.</p>
          </div>
        </div>
      </section>
      <EditingSection title={<>Editing <em>Process</em></>} items={process} />
      <EditingSection title={<>Problem <em>&amp; Solution</em></>} items={cases} tinted />
      {images.length > 0 && (
        <section className="container js-section">
          <h2>Premiere Pro <em>Timeline</em></h2>
          {images.map(({ path, caption }) => (
            <figure key={path}>
              <img loading="lazy" src={import.meta.env.BASE_URL + path} alt={caption} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </section>
      )}
      <section className="container js-section hm-split">
        <h2>Result <em>&amp; Reflection</em></h2>
        <div>
          <p className="hm-lead">하나의 캠페인을 가로 메인 영상과 세로 숏폼 두 편으로 완성해 제출했습니다.</p>
          <p>여러 사람이 만든 장면을 이어 보면서 각 층의 마지막 컷이 다음 층의 첫인상에도 영향을 준다는 점을 배웠습니다. 층별로 작업을 나누고 최종 시퀀스에서 다시 연결하는 과정에서 영상 전체의 리듬을 살피는 일이 중요했습니다.</p>
          <a className="hm-notes" href="https://app.notion.com/p/4300916e207f805aac2ed0ab4a69c0f2" target="_blank" rel="noopener noreferrer">
            제작 과정 자세히 보기 <span aria-hidden="true">↗</span><span className="sr-only"> (Notion, 새 탭)</span>
          </a>
          <a className="round-link js-return" href="#work">Back to Works <span aria-hidden="true">↖</span></a>
        </div>
      </section>
    </main>
    <footer className="container footer"><a className="logo" href="#home">MINJIN.</a><p>Soft Blue, Bold Ideas.</p><a href="#work">Video Works ↗</a></footer>
  </>
}
