import { useEffect, useRef } from 'react'
import Header from '../components/Header'
import { selectedVideos, roles, productionSteps, editingDetails } from '../data/jewelryShorts'
import './JewelryShorts.css'

function DriveVideo({ video }) {
  const url = `https://drive.google.com/file/d/${video.id}`
  return (
    <article>
      <div className="js-video">
        <iframe src={url + '/preview'} title={video.title} allow="autoplay; fullscreen" allowFullScreen />
      </div>
      <h3>{video.title}</h3>
      <a className="js-original" href={url + '/view'} target="_blank" rel="noopener noreferrer"
        aria-label={video.title + ' 원본 보기 (새 탭)'}>원본 보기 ↗</a>
    </article>
  )
}

function Heading({ number, label, children }) {
  return <div className="js-heading"><p className="eyebrow">{number} / {label}</p><h2>{children}</h2></div>
}

export default function JewelryShorts() {
  const main = useRef(null)
  useEffect(() => {
    const root = main.current
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = root.querySelectorAll('[data-js-reveal]')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.remove('js-pending'); observer.unobserve(entry.target) }
    }), { threshold: .04 })
    elements.forEach(element => { element.classList.add('js-pending'); observer.observe(element) })
    return () => { observer.disconnect(); elements.forEach(element => element.classList.remove('js-pending')) }
  }, [])
  return <>
    <a className="skip-link" href="#main" onClick={event => { event.preventDefault(); main.current.focus(); main.current.scrollIntoView({ behavior: 'instant' }) }}>본문 바로가기</a>
    <Header />
    <main id="main" className="jewelry-shorts" ref={main} tabIndex={-1}>
      <section className="container js-hero">
        <a className="js-back" href="#work">← Back to Works</a>
        <div className="js-hero-grid">
          <div className="hero-enter"><p className="eyebrow">01 / JEWELRY SHORT-FORM CONTENTS</p><h1 id="jewelry-shorts-title" tabIndex={-1}>Jewelry<br /><span>Short-form</span><br />Contents</h1><p className="js-lead">주얼리 숏폼 콘텐츠 촬영 및 편집</p><p>Video Shooting · Editing · Subtitle · BGM</p><a className="js-back" href="#/work/jewelry-shorts" onClick={event => { event.preventDefault(); document.getElementById('jewelry-videos').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); document.getElementById('jewelry-videos').focus({ preventScroll: true }) }}>Selected Videos ↓</a></div>
          <div className="js-summary">
            <p className="eyebrow">02 / OVERVIEW</p>
        <div><p>주얼리 제품을 소개하는 약 20~30초 분량의 세로형 숏폼 콘텐츠를 제작했습니다. 직접 촬영을 진행하고 Adobe Premiere Pro를 활용해 컷 편집, 자막 삽입, 배경음악을 구성했습니다.</p><dl><div><dt>유형</dt><dd>주얼리 관련 숏폼 제작 아르바이트</dd></div><div><dt>담당</dt><dd>{roles.join(' · ')}</dd></div><div><dt>도구</dt><dd>Adobe Premiere Pro</dd></div></dl></div>
          </div>
        </div>
      </section>
      <section className="js-tinted js-section" aria-labelledby="jewelry-videos"><div className="container">
        <Heading number="03" label="SELECTED VIDEOS"><span id="jewelry-videos" tabIndex={-1}>Selected<br /><em>Videos.</em></span></Heading>
        <p>대표 영상 {selectedVideos.length}편 · 재생되지 않으면 각 영상 아래의 원본 보기 링크를 이용해 주세요.</p>
        <div className="js-video-grid">
          {selectedVideos.map(video => <DriveVideo key={video.id} video={video} />)}
        </div>
      </div></section>
      <section className="container js-section" data-js-reveal><Heading number="04" label="PRODUCTION PROCESS">From shooting<br /><em>to the edit.</em></Heading><ol className="js-process">{productionSteps.map(([title, text], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section className="js-tinted js-section"><div className="container"><Heading number="05" label="EDITING DETAILS">Inside<br /><em>the edit.</em></Heading><div className="js-edit-topics">{editingDetails.map(detail => <div key={detail.id}><h3>{detail.title}</h3><p>{detail.text}</p></div>)}</div>
        <div className="js-details">
          <article data-js-reveal>
            <p className="eyebrow">EDITING CASE / 대표 편집 사례</p>
            <h3>아직도큐빅</h3>
            <p>첫 장면에서는 귀걸이에 화살표와 ‘큐빅’ 자막을 붙여 비교할 소재를 짚었습니다. 21초에는 큐빅과 모이사나이트를 한 화면에 놓고 각각의 이름을 화살표로 연결해 두 소재를 구분했습니다.</p>
          </article>
        </div>
      </div></section>
      <section className="container js-section" data-js-reveal><Heading number="06" label="REFLECTION">Every second<br /><em>matters.</em></Heading><p className="js-reflection">짧은 영상 안에서 제품의 매력을 전달하기 위해 촬영 구도, 컷 연결, 자막과 음악이 중요하다는 것을 경험했습니다. 촬영한 장면을 편집하며 각 요소가 영상의 흐름과 리듬에 어떻게 영향을 주는지 고민했습니다.</p><a className="round-link js-return" href="#work">Back to Works <span aria-hidden="true">↖</span></a></section>
    </main>
    <footer className="container footer"><a className="logo" href="#home">MINJIN.</a><p>Soft Blue, Bold Ideas.</p><a href="#work">Video Works ↗</a></footer>
  </>
}
