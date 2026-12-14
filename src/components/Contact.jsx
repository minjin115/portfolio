import { useState } from 'react'

const email = 'kmjqwer1234-@naver.com'

export default function Contact() {
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('이메일 주소를 복사했습니다.')
    } catch {
      setMessage('이메일 주소를 직접 선택해 복사해 주세요.')
    }
  }

  return (
    <section id="contact" className="contact section-space">
      <div className="container" data-reveal>
        <p className="eyebrow">04 / GET IN TOUCH</p>
        <h2>Let's create<br />something <em>meaningful.</em></h2>
        <div className="contact-bottom">
          <p>영상과 콘텐츠를 함께 만들어갈 팀을 찾고 있습니다.<br />영상편집 직무 채용 및 프로젝트 관련 연락을 기다립니다.</p>
          <div className="contact-actions">
            <a className="contact-email" href={`mailto:${email}`}>이메일로 연락하기 <span aria-hidden="true">↗</span></a>
            <div className="contact-address">
              <span>{email}</span>
              <button type="button" onClick={copyEmail} aria-label="이메일 주소 복사">복사</button>
            </div>
            <span className="contact-feedback" role="status">{message}</span>
            <div className="contact-links">
              <a href="https://app.notion.com/p/3a30916e207f805fa606d8d3a3bef805" target="_blank" rel="noopener noreferrer">Notion 작업 기록 보기 <span aria-hidden="true">↗</span><span className="sr-only"> (새 탭)</span></a>
              <a href="https://github.com/minjin115" target="_blank" rel="noopener noreferrer">GitHub에서 작업 보기 <span aria-hidden="true">↗</span><span className="sr-only"> (새 창)</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
