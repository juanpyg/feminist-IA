import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './ImpactSection.css';

const ImpactSection = () => {
  return (
    <div className="impact-section section">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2 className="section-title">Sociedad del conocimiento incluyente: diversidad y expresiones culturales</h2>
          </Col>
        </Row>
        
        <Row className="mt-5">
          <Col lg={6} className="mb-4">
            <div className="impact-card">
              <div className="impact-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3 className="impact-title">Impacto</h3>
              <p className="impact-text">
                Durante tres años hemos trabajado en alianza con distintas instituciones académicas y medios de comunicación para establecer contacto con la comunidad. Gracias a la respuesta, hemos capacitado de manera directa en el Estado de Nuevo León y la Ciudad de México a más de 500 mujeres; a través de un programa de radio semanal alcanzamos a +16,000 mujeres en el área metropolitana de Monterrey y fuera del país.
              </p>
            </div>
          </Col>
          
          <Col lg={6} className="mb-4">
            <div className="impact-card">
              <div className="impact-icon">
                <i className="fas fa-thumbs-up"></i>
              </div>
              <h3 className="impact-title">Alcance</h3>
              <p className="impact-text">
                Una mujer digital saldrá con un correo electrónico, utilizando más de una red social (Facebook, Twitter, Instagram, Pinterest, etc.) Dominará las herramientas básicas de office, sabrá trabajar en la nube, podrá crear su propio contenido y desarrollará un proyecto personal. Será una mujer capaz de conectarse consigo misma y su entorno.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Image Section with Overlay Text */}
      <div className="image-section">
        <div className="image-overlay"></div>
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h2 className="image-text">La tecnología es solo el pretexto para el empoderamiento</h2>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default ImpactSection;

