import { Nav, Navbar } from 'react-bootstrap'
import { NavLink, Outlet } from 'react-router'

function Layout() {

  return <>
    <Navbar bg="primary" variant="dark" sticky="top" expand="lg">
      <Navbar.Brand as={NavLink} to="/" className='ps-2 ms-2'>My App</Navbar.Brand>
      <Nav className="me-auto">
        <Nav.Link as={NavLink} to="test1">Test 1</Nav.Link>
        <Nav.Link as={NavLink} to="test2">Test 2</Nav.Link>
        <Nav.Link as={NavLink} to="test3">Test 3</Nav.Link>
      </Nav>
    </Navbar>
    <Outlet />
  </>
}

export default Layout
