import Header from '../components/Header'
import './JewelryShorts.css'
import './Humane.css'
import './GunsanVlog.css'

const overview = [
  ['유형', '개인 영상편집 프로젝트'],
  ['촬영', 'iPhone 13'],
  ['편집', 'Adobe Premiere Pro'],
  ['담당', '촬영, 영상 구성, 컷 편집, 자막, 음악 및 효과음 편집'],
]
const tasks = [
  '여행 영상 소스 선별 및 컷 편집',
  '여행의 흐름에 맞춘 장면 구성',
  '오프닝 타이틀 및 자막 제작',
  '음악과 장면 전환 타이밍 조절',
  '상황에 맞는 효과음 및 현장음 정리',
]
const stills = [
  ['drinks', '세 사람이 함께 들어 올린 음료'],
  ['drive', '차창 너머로 가로등이 이어지는 밤길'],
  ['dinner', '연어와 모둠회가 놓인 저녁 식탁'],
]

export default function GunsanVlog() {
  return <>
    <a className="skip-link" href="#/work/gunsan-vlog" onClick={event => {
      event.preventDefault()
      document.getElementById('main').focus()
    }}>본문 바로가기</a>
    <Header />
    <main id="main" className="humane gunsan" tabIndex={-1}>
      <section className="container js-hero">
        <a className="js-back" href="#work">← Back to Works</a>
        <p className="eyebrow">04 / Personal Travel Video</p>
        <h1 id="gunsan-title" tabIndex={-1}>Gunsan Travel Vlog<span>.</span></h1>
        <p className="hm-lead">군산 1박 2일 브이로그</p>
        <p>차 안에서 함께 듣던 음악부터 저녁 식탁까지, 군산에서 보낸 이틀을 담았습니다.</p>
        <figure className="gunsan-player">
          <iframe title="Gunsan Travel Vlog — 군산 1박 2일 브이로그"
            src="https://www.youtube.com/embed/tZ-zW_GobB0?playsinline=1"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          <figcaption>
            <span>16:9 롱폼 · 05:41</span>
            <a href="https://youtu.be/tZ-zW_GobB0" target="_blank" rel="noopener noreferrer">YouTube에서 보기 ↗</a>
          </figcaption>
        </figure>
      </section>
      <section className="js-tinted">
        <div className="container js-section js-overview">
          <div>
            <h2>Project <em>Overview</em></h2>
            <dl>{overview.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
          </div>
          <div>
            <h2>About <em>the Project</em></h2>
            <p>군산 1박 2일 여행에서 직접 촬영한 영상을 바탕으로 제작한 여행 브이로그입니다.</p>
            <p>여행 중 경험한 장면들을 자연스럽게 연결하고, 음악과 자막을 활용하여 여행의 분위기와 흐름을 전달할 수 있도록 편집했습니다.</p>
          </div>
        </div>
      </section>
      <section className="container js-section">
        <div className="hm-split">
          <h2>Editing <em>Process</em></h2>
          <ol>{tasks.map((task, index) => (
            <li className="hm-step" key={task}><span aria-hidden="true">0{index + 1}</span>{task}</li>
          ))}</ol>
        </div>
        <div className="gunsan-stills">
          {stills.map(([name, alt]) => (
            <img key={name} src={import.meta.env.BASE_URL + 'projects/gunsan-vlog/' + name + '.jpg'}
              alt={alt} width="1600" height="900" loading="lazy" />
          ))}
        </div>
        <a className="round-link js-return" href="#work">Back to Works <span aria-hidden="true">↖</span></a>
      </section>
    </main>
    <footer className="container footer"><a className="logo" href="#home">MINJIN.</a><p>Soft Blue, Bold Ideas.</p><a href="#work">Video Works ↗</a></footer>
  </>
}
