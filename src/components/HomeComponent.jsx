import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, Outlet } from 'react-router-dom';

const HomeComponent = () => {
  return (
    <div style={{ backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <Navbar expand="lg" className="bg-dark navbar-dark mb-4 shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold">
            <i className="bi bi-trophy me-2"></i>
            Tournament Software
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="mx-2">
                <i className="bi bi-house-door me-1"></i> Home
              </Nav.Link>
              <Nav.Link as={Link} to="/form" className="mx-2">
                <i className="bi bi-plus-circle me-1"></i> Add Entry
              </Nav.Link>
              <Nav.Link as={Link} to="/table" className="mx-2">
                <i className="bi bi-table me-1"></i> View Table
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container>
        <Outlet />
      </Container>
    </div>
  )
}

export default HomeComponent
