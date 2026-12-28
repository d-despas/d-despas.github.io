import { Image, Nav, Navbar } from 'react-bootstrap'
import { NavLink, Outlet } from 'react-router'

function Layout() {

  return <>
    <Navbar bg="dark" variant="dark" sticky="top" expand="md" className="bg-gradient shadow p-1">
      <Navbar.Brand as={NavLink} to="/" className="ps-2 ms-2">
        <Image src="/profile.jpg" roundedCircle width={32} height={32} className="me-2" alt="" />
        Damien Despas
      </Navbar.Brand>
      <Nav className="me-auto">
        <Nav.Link as={NavLink} to="/curriculum-vitae">Mon CV</Nav.Link>
      </Nav>
    </Navbar>
    <Outlet />
  </>
}

export default Layout
