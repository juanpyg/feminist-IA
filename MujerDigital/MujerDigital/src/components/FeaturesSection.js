import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './FeaturesSection.css';

const FeaturesSection = () => {
  return (
    <div id="features-section" className="features-section section">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2 className="section-title">Todxs unidos, todxs conectados</h2>
          </Col>
        </Row>
        
        <Row className="mt-5">
          <Col lg={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon purple">
                <i className="fas fa-smile"></i>
              </div>
              <h3 className="feature-title">Conocemos</h3>
              <p className="feature-text">
                Trabajamos en la creación de círculos virtuosos de mujeres, los cuales nos han permitido la graduación de la primer generación del Diplomado Mujer Digital, 15 mujeres de las cuales, 6 se han sumado al equipo de capacitadoras.
              </p>
            </div>
          </Col>
          
          <Col lg={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon purple">
                <i className="fas fa-smile"></i>
              </div>
              <h3 className="feature-title">Incluimos</h3>
              <p className="feature-text">
                Buscamos reincorporar mujeres a partir de los 40 años en el campo laboral activo, ya sea vinculando las con empresas, fortaleciendo habilidades para emprender un negocio o en el autoempleo.
              </p>
            </div>
          </Col>
          
          <Col lg={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon heart">
                <i className="fas fa-heart"></i>
              </div>
              <h3 className="feature-title">Acompañamos</h3>
              <p className="feature-text">
                Brindamos los conocimientos y herramientas necesarias para que las mujeres aprendan el uso de la computadora y los dispositivos móviles en un proceso de auto-empoderamiento y autodependencia cognitiva, emocional y económica.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Call to Action Section */}
      <div className="cta-section">
        <div className="cta-overlay"></div>
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h2 className="cta-text">Más mujeres en las TIC, para la construcción de la Cultura Digital</h2>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default FeaturesSection;

