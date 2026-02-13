import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import logo from '../assets/logo.png';
import './CallToActionSection.css';

const CallToActionSection = () => {
  return (
    <div className="cta-page-section section">
      <Container>
        <Row className="align-items-center justify-content-center">
          <Col lg={12} className="text-center mb-5">
            <div className="cta-content">
              <h1 className="cta-headline">
                ¿Qué esperas para ser tú una{' '}
                <span className="cta-logo-inline">
                  <img 
                    src={logo} 
                    alt="Mujer Digital" 
                    className="logo-inline"
                  />
                </span>
                <span className="cta-question-mark">?</span>
              </h1>
            </div>
          </Col>
        </Row>
        
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="cta-buttons">
              <Button className="btn-teal btn-lg me-3 mb-3" href="#ingresar">
                INGRESAR
              </Button>
              <Button className="btn-teal btn-lg me-3 mb-3" href="#registro">
                REGISTRO
              </Button>
              <Button className="btn-teal btn-lg mb-3" href="#contacto">
                CONTACTO
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CallToActionSection;

