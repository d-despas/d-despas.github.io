import { Dropdown, Image, Nav, Navbar } from 'react-bootstrap'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { LANG_NAMES, LANGS, rememberLang, type Lang } from './i18n/langs'
import { useT } from './i18n/i18n'
import { useLangParam } from './routes/useLangParam'

function LanguageSwitcher() {
  const lang = useLangParam()
  const navigate = useNavigate()
  const location = useLocation()

  const switchTo = (next: Lang) => {
    rememberLang(next)
    const rest = location.pathname.replace(/^\/[a-z]{2}/, '')
    navigate(`/${next}${rest || '/'}`)
  }

  return (
    <Dropdown align="end" onSelect={key => key && switchTo(key as Lang)}>
      <Dropdown.Toggle variant="outline-light" size="sm" id="lang-dropdown">
        {LANG_NAMES[lang].flag} {lang.toUpperCase()}
      </Dropdown.Toggle>
      <Dropdown.Menu>
        {LANGS.map(l => (
          <Dropdown.Item key={l} active={l === lang} eventKey={l}>
            {LANG_NAMES[l].flag} {LANG_NAMES[l].label}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  )
}

function Layout() {
  const t = useT()

  return <>
    <Navbar bg="dark" variant="dark" sticky="top" expand="md" className="bg-gradient shadow p-1">
      <Navbar.Brand as={Link} to="/" className="ps-2 ms-2">
        <Image src="/profile.jpg" rounded width={32} height={32} className="me-2" alt="" />
        Damien Despas
      </Navbar.Brand>
      <Nav className="me-auto">
        <Nav.Link as={Link} to="curriculum-vitae">{t('nav.cv')}</Nav.Link>
      </Nav>
      <Nav className="me-2">
        <LanguageSwitcher />
      </Nav>
    </Navbar>
    <Outlet />
  </>
}

export default Layout
