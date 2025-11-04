import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

function NavBarMenuApp() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">Piotr Bednarski</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/home">Home</Nav.Link>
            <Nav.Link href="/lab01">Lab 01</Nav.Link>
            <Nav.Link href="/lab02">Lab 02</Nav.Link>
            <Nav.Link href="/lab03">Lab 03</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBarMenuApp;
