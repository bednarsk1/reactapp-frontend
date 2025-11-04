import React from "react";
import { Container } from "react-bootstrap";

function FooterApp() {
  return (
    <footer className="bg-light text-center py-3 mt-auto">
      <Container>
        <img
          src="src\assets\WSEI-Kraków-logo-570x570.png"
          alt="Logo uczelni"
          height="40"
        />
        <p className="mt-2 mb-0">
          Autor: Piotr Bednarski | piotr.bednarski@microsoft.wsei.edu.pl
        </p>
      </Container>
    </footer>
  );
}

export default FooterApp;
