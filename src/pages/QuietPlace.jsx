import { useState } from 'react'
import Header from '../components/Header'
import { projects } from '../data/projects'
import './JewelryShorts.css'
import './QuietPlace.css'

const project = projects.find(item => item.id === 'a-quiet-place')
const imageBase = `${import.meta.env.BASE_URL}projects/a-quiet-place/`
const scenes = [
  ['town.jpg', '버려진 마을의 전경', '텅 빈 거리 양쪽에 방치된 자동차와 상점들'],
  ['footsteps.jpg', '소리를 죽인 발걸음', '모래 위를 조심스럽게 딛는 맨발의 클로즈업'],
  ['lookout.jpg', '주변을 살피는 시선', '고개를 돌려 뒤쪽을 경계하는 엄마의 표정'],
]

const trailers = [
  { label: '2분 메인 예고편', id: 'hfoasGfaj34' },
  { label: '1분 예고편', id: 'ULD1Czgv_v8' },
]

const notes = [
  ['제작 과정 전체 보기', '팀의 제작 흐름과 역할 분담', 'https://app.notion.com/p/4370916e207f80aab3bcc7ae0a34c918'],
  ['스토리보드 보기', '오프닝과 가족 이동 장면의 컷 구성', 'https://app.notion.com/p/4370916e207f80b4b411e9772bd2ee33'],
  ['편집 과정 보기', 'Premiere Pro 컷 편집과 사운드 작업', 'https://app.notion.com/p/43d0916e207f80b4b697cf5fcd1bdc88'],
]

export default function QuietPlace() {
  const [active, setActive] = useState(trailers[0])
  return <>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault()
      document.getElementById('main').focus()
    }}>본문 바로가기</a>
    <Header />
    <main className="jewelry-shorts quiet" id="main" tabIndex={-1}>
      <section className="container js-hero">
        <a className="js-back" href="#work">← Back to Works</a>
        <div className="js-hero-grid">
          <div>
            <p className="eyebrow">{project.number} / {project.category}</p>
            <h1 id="quiet-title" tabIndex={-1}>A Quiet <br /><span>Place</span></h1>
            <p className="js-lead">AI 영화 예고편 제작</p>
            <p>Team Project · Premiere Pro · Google Flow</p>
          </div>
          <div className="js-summary">
            <p className="eyebrow">02 / OVERVIEW</p>
            <p>작은 소리도 위험이 되는 세계를 AI로 재구성했습니다. 텅 빈 마을에서 가족의 맨발로 시선을 옮기며 소리를 죽여야 하는 긴장감을 담았습니다.</p>
            <dl>
              <div><dt>유형</dt><dd>AI 영화 예고편 팀 프로젝트</dd></div>
              <div><dt>담당</dt><dd>오프닝 및 가족 이동 장면 제작, 전체 예고편 통합 편집</dd></div>
              <div><dt>도구</dt><dd>Adobe Premiere Pro, Google Flow, ChatGPT</dd></div>
              <div><dt>결과물</dt><dd>2분 메인 예고편, 1분 예고편</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="js-section js-tinted" aria-labelledby="quiet-videos">
        <div className="container quiet-videos">
          <div className="quiet-cover">
            <div className="js-heading">
              <p className="eyebrow">03 / FINAL VIDEOS</p>
              <h2 id="quiet-videos">Final<br /><em>Videos.</em></h2>
            </div>
            <img src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} />
          </div>
          <div>
            <div className="quiet-controls">
              {trailers.map(video => (
                <button key={video.id} type="button" aria-pressed={active === video}
                  onClick={() => setActive(video)}>{video.label}</button>
              ))}
              <a href={`https://youtu.be/${active.id}`} target="_blank" rel="noopener noreferrer">
                YouTube에서 보기 ↗
              </a>
            </div>
            <iframe title={`A Quiet Place · ${active.label}`}
              src={`https://www.youtube-nocookie.com/embed/${active.id}`}
              allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          </div>
        </div>
      </section>
      <section className="container js-section quiet-stills" aria-labelledby="quiet-stills-title">
        <div className="js-heading">
          <p className="eyebrow">04 / EDITING PROCESS</p>
          <h2 id="quiet-stills-title">Editing <em>Process.</em></h2>
        </div>
        <h3>스토리보드와 AI 장면 제작</h3>
        <p>오프닝과 가족 이동 장면의 스토리보드를 작성하고, 컷별 AI 이미지와 영상 소스를 제작했습니다.</p>
        <div className="quiet-scenes">
          {scenes.map(([file, caption, alt]) => (
            <figure key={file}>
              <img src={imageBase + file} alt={alt} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="quiet-edit">
          <div>
            <h3>시퀀스 통합과 컷 편집</h3>
            <p>팀원별 영상 소스와 제가 제작한 장면을 하나의 시퀀스로 합치고, 2분 메인 예고편과 1분 예고편의 길이에 맞춰 컷을 편집했습니다.</p>
            <h3>화면 전환과 타이포그래피</h3>
            <p>Fade In과 Dip to Black으로 장면을 열고 닫고, 빠른 전환에는 Hard Cut과 Flash Cut을 사용했습니다. 레터박스를 적용하고 타이포그래피의 등장 시점을 조정했습니다.</p>
            <h3>사운드 편집</h3>
            <p>장면 전환과 짧은 암전(Blackout)에 맞춰 배경음악(BGM)과 효과음의 타이밍을 조정했습니다.</p>
          </div>
          <figure className="quiet-timeline">
            <a href={imageBase + 'timeline.png'} target="_blank" rel="noopener noreferrer">
              <img src={imageBase + 'timeline.png'} width="1920" height="1080" loading="lazy"
                alt="Premiere Pro 타임라인에 배치한 예고편 영상과 여러 트랙의 오디오 클립" />
              <span>원본 보기 ↗</span>
            </a>
            <figcaption>Premiere Pro · 배경음악과 효과음 편집</figcaption>
          </figure>
        </div>
      </section>
      <section className="js-section js-tinted" aria-labelledby="quiet-process-title">
        <div className="container">
          <div className="js-heading">
            <p className="eyebrow">05 / PRODUCTION DOCUMENTATION</p>
            <h2 id="quiet-process-title">Production <em>Notes.</em></h2>
          </div>
          <div className="quiet-notes">
            {notes.map(([label, description, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                <strong>{label} <span aria-hidden="true">↗</span></strong>
                {description}
              </a>
            ))}
          </div>
          <a className="round-link js-return" href="#work">Back to Works <span aria-hidden="true">↖</span></a>
        </div>
      </section>
    </main>
    <footer className="container footer"><a className="logo" href="#home">MINJIN.</a><p>Soft Blue, Bold Ideas.</p><a href="#work">Video Works ↗</a></footer>
  </>
}
