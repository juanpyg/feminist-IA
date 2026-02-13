import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Header.css';

const Header = () => {
  return (
    <Navbar className="custom-header" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img 
            src={logo} 
            alt="Mujer Digital Logo" 
            className="logo-small me-2"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav>
            <Nav.Link as={Link} to="/" className="text-white">Ingresar</Nav.Link>
            <Nav.Link as={Link} to="/" className="text-white">Registro</Nav.Link>
            <Nav.Link as={Link} to="/" className="text-white">Blog</Nav.Link>
            <Nav.Link as={Link} to="/feminist-ia" className="text-white">FEMINIST-IA</Nav.Link>
            <Nav.Link as={Link} to="/centro-informacion-segura" className="text-white">Centro de Información Segura</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

