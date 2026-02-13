import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="custom-footer">
      <Container>
        <Row className="footer-content">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h4 className="footer-title">Acerca</h4>
            <p className="footer-text">
              Mujer Digital es una propuesta de educación e inclusión digital que busca disminuir la #BrechaDigital de género y generacional en mujeres de 35 a 70 años, a través de la capacitación presencial, un proceso de acompañamiento en el auto-empoderamiento de las mujeres y la creación de contenido transmedia.
            </p>
          </Col>
          
          <Col lg={6} className="text-lg-end">
            <div className="footer-nav">
              <button className="scroll-top-btn" onClick={scrollToTop}>
                <i className="fas fa-arrow-up"></i>
              </button>
              <ul className="footer-links">
                <li><a href="#blog">Blog</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#terminos">Términos de uso</a></li>
                <li><a href="#privacidad">Aviso de privacidad</a></li>
                <li><a href="#contacto">Contacto</a></li>
              </ul>
            </div>
          </Col>
        </Row>
        
        <Row>
          <Col lg={12}>
            <div className="footer-bottom">
              <p className="footer-copyright">
                MIT License - © 2015 Mujer Digital, All rights reserved. Made from real by{' '}
                <span className="footer-brand">OneSmart.Tech</span>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

