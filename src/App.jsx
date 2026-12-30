import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import ProjectCard from './components/ProjectCard'
import Skills from './components/Skills'
import Experience, { AdditionalExperience } from './components/Experience'
import Contact from './components/Contact'
import { projects } from './data/projects'
import './App.css'
import Ongyeol from './pages/Ongyeol'
import TreeInterview from './pages/TreeInterview'
import JewelryShorts from './pages/JewelryShorts'
import Humane from './pages/Humane'
import GunsanVlog from './pages/GunsanVlog'
import QuietPlace from './pages/QuietPlace'

const workPages = {
  '#/work/a-quiet-place': { Page: QuietPlace, title: 'A Quiet Place', id: 'quiet-title' },
  '#/work/jewelry-shorts': { Page: JewelryShorts, title: 'Jewelry Short-form Contents', id: 'jewelry-shorts-title' },
  '#/work/humane': { Page: Humane, title: 'HUMANE', id: 'humane-title' },
  '#/work/tree-interview': { Page: TreeInterview, title: '나무의 구직 인터뷰', id: 'tree-interview-title' },
  '#/work/ongyeol': { Page: Ongyeol, title: 'ONGYEOL', id: 'ongyeol-title' },
  '#/work/gunsan-vlog': { Page: GunsanVlog, title: 'Gunsan Travel Vlog', id: 'gunsan-title' },
}

function Portfolio() {
  const main = useRef(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = main.current.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.remove('reveal-pending'); observer.unobserve(entry.target) }
    }), { threshold: .08 })
    elements.forEach(el => { el.classList.add('reveal-pending'); observer.observe(el) })
    return () => { observer.disconnect(); elements.forEach(el => el.classList.remove('reveal-pending')) }
  }, [])
  return <><a className="skip-link" href="#main">본문 바로가기</a><Header /><main id="main" ref={main}><Hero /><About /><Experience />
    <section id="work" className="works section-space"><div className="container"><div className="section-heading" data-reveal><div><p className="eyebrow">02 / VIDEO WORKS</p><h2>Video<br /><em>Works.</em></h2></div><p className="section-note">장면의 흐름과 리듬으로 전하는 이야기.<br />영상 기획과 편집, 제작 경험을 소개합니다.</p></div><div className="projects-list">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div></div></section>
    <AdditionalExperience />
    <Skills /><Contact /></main><footer className="container footer"><a className="logo" href="#home">MINJIN.</a><p>Soft Blue, Bold Ideas.</p><a href="#home">Back to top ↑</a></footer></>
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const detail = workPages[hash]
  const previousDetail = useRef(detail)
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useLayoutEffect(() => {
    document.title = detail ? `${detail.title} — MINJIN.` : 'MINJIN. — Video Editor · Content Creator'
    if (detail) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById(detail.id)?.focus({ preventScroll: true })
    } else if (previousDetail.current) {
      const target = document.getElementById(hash.slice(1)) || document.getElementById('work')
      target?.setAttribute('tabindex', '-1')
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: 'instant' })
    }
    previousDetail.current = detail
  }, [hash, detail])
  return detail ? <detail.Page /> : <Portfolio />
}
