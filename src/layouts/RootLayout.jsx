import { Outlet } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import FooterApp from "../components/FooterApp";

function RootLayout() {
  return (
    <Container className="d-flex flex-column min-vh-100">
      {/* Nawigacja */}
      <Navbar bg="light" expand="lg" className="mb-4">
        <Navbar.Brand href="/home">Moja aplikacja</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="/home">Home</Nav.Link>
          <Nav.Link href="/lab01">Lab01</Nav.Link>
          <Nav.Link href="/lab02">Lab02</Nav.Link>
          <Nav.Link href="/lab03">Lab03</Nav.Link>
          <Nav.Link href="/lab04">Lab04</Nav.Link>
          <Nav.Link href="/lab05">Lab05</Nav.Link>
        </Nav>
      </Navbar>

      {/* Główna zawartość */}
      <main className="flex-grow-1">
        <Outlet />
      </main>

      {/* Stopka */}
      <FooterApp />
    </Container>
  );
}

export default RootLayout;
