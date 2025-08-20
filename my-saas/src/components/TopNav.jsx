// src/components/TopNav.jsx
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function TopNav() {
  const { user, role, logout } = useAuth();
  return (
    <Navbar bg="light" expand="lg" className="mb-4 border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/">My SaaS</Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="me-auto">
            {role === "admin" && <Nav.Link as={Link} to="/admin">Admin</Nav.Link>}
          </Nav>
          <Nav>
            {user ? (
              <>
                <Navbar.Text className="me-3">{user.email} ({role})</Navbar.Text>
                <Button variant="outline-danger" onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
