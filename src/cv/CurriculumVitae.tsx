import { useEffect, useState } from 'react'
import { Col, Nav, Row } from 'react-bootstrap'
import { Github, Globe2, Linkedin } from 'react-bootstrap-icons'
import { loadCv, type Cv, type CvSection } from './data'
import { useT } from '../i18n/i18n'
import { useLangParam } from '../routes/useLangParam'

function Entry({ period, title, details, variant }: { period: string; title: string; details: string[]; variant?: string }) {
  return <div className="mb-3">
    <h6><span className={`text-${variant ?? 'secondary'}`}>{period} :</span> {title}</h6>
    {details.length > 0 && <p className="mb-0">
      {details.map((d, i) => <span key={i}>&emsp;{d}<br /></span>)}
    </p>}
  </div>
}

function SectionContent({ section }: { section: CvSection }) {
  if (section.groups) {
    return <>
      {section.groups.map((group, g) => <div key={g}>
        {group.subtitle && <h5>{group.subtitle}</h5>}
        {group.items.map((item, i) => <Entry key={i} period={item.period} title={item.title} details={item.details} variant={section.variant} />)}
      </div>)}
    </>
  }
  if (section.paragraphs) {
    return <>
      {section.paragraphs.map((p, i) => <p key={i}>
        {p.text}{' '}
        {p.link && <a href={p.link} target="_blank" rel="noreferrer">{p.link}</a>}
      </p>)}
    </>
  }
  if (section.lines) {
    return <p>
      {section.lines.map((l, i) => <span key={i}><strong>{l.label}&nbsp;:</strong> {l.text}<br /></span>)}
    </p>
  }
  return <>{section.items?.map((item, i) => <Entry key={i} period={item.period} title={item.title} details={item.details} variant={section.variant} />)}</>
}

export default function CurriculumVitae() {
  const lang = useLangParam()
  const t = useT()
  const [cv, setCv] = useState<Cv | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    loadCv(lang).then(setCv).catch(e => setError(String(e)))
  }, [lang])

  useEffect(() => {
    if (!cv) return
    // Keep the sticky sidebar exactly under the (fixed-height) top navbar
    const navbar = document.querySelector<HTMLElement>('.navbar')
    const sidebar = document.getElementById('cv-scrollspy')
    if (navbar && sidebar) {
      const setOffset = () => sidebar.style.top = `${navbar.offsetHeight}px`
      setOffset()
      window.addEventListener('resize', setOffset)
      return () => window.removeEventListener('resize', setOffset)
    }
  }, [cv])

  useEffect(() => {
    if (!cv) return
    // Section whose heading has crossed the top 120px line of the viewport is active;
    // the last such section wins (falls back to the first section at the very top).
    const onScroll = () => {
      const ids = cv.sections.map(s => s.id)
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [cv])


  if (error) return <p className="text-danger m-3">{t('cv.error')} {error}</p>
  if (!cv) return <p className="m-3">{t('cv.loading')}</p>

  return (
    <Row className="g-0">
      <Col md={3} xl={2} className="d-none d-md-block">
        <Nav id="cv-scrollspy" className="nav-pills flex-column align-items-stretch pt-1 pb-3 px-3 position-sticky shadow">
          <Nav.Item className="text-center mb-2 pt-2">
            <Globe2 className="me-1" /> {t('cv.location')}
          </Nav.Item>
          {cv.sections.map(s => (
            <Nav.Item key={s.id}>
              <Nav.Link href={`#${s.id}`} className="py-1 text-capitalize" active={activeId === s.id}>{s.title.toLowerCase()}</Nav.Link>
            </Nav.Item>
          ))}
          <Nav.Item className="text-center mt-2">
            <a className="link-dark me-2" href="https://www.linkedin.com/in/despas/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a className="link-dark" href="https://github.com/d-despas" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
          </Nav.Item>
        </Nav>
      </Col>
      <Col xs={12} md={8} tabIndex={0} className="mt-3 mb-3 ps-4">
        {cv.sections.map(section => (
          <section key={section.id} id={section.id} className="section-anchor">
            <h4 className="mb-4">{section.title}</h4>
            <SectionContent section={section} />
          </section>
        ))}
      </Col>
    </Row>
  )
}
