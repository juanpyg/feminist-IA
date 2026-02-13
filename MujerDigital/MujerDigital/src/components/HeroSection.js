import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import logo from '../assets/logo.png';
import './HeroSection.css';

const HeroSection = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById('features-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="hero-section">
      {/* Upper Part - White Background */}
      <div className="hero-upper">
        <Container>
          <Row className="align-items-center">
            <Col lg={12} className="text-center mb-5">
              <div className="logo-container">
                <img 
                  src={logo} 
                  alt="Mujer Digital Logo" 
                  className="logo-img"
                />
                <div className="logo-text">MUJER DIGITAL</div>
              </div>
            </Col>
          </Row>
          
          <Row>
            <Col lg={6}>
              <div className="speech-bubbles-left">
                <div className="speech-bubble">
                  <div className="speech-bubble-content purple-overlay">
                    <div className="speech-bubble-placeholder">
                      <i className="fas fa-users fa-3x"></i>
                      <p>Comunidad de mujeres</p>
                    </div>
                  </div>
                </div>
                <div className="speech-bubble">
                  <div className="speech-bubble-content teal-overlay">
                    <div className="speech-bubble-placeholder">
                      <i className="fas fa-graduation-cap fa-3x"></i>
                      <p>Capacitación y empoderamiento</p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="speech-bubbles-right">
                <div className="speech-bubble">
                  <div className="speech-bubble-content purple-overlay">
                    <div className="speech-bubble-placeholder">
                      <i className="fas fa-laptop-code fa-3x"></i>
                      <p>Tecnología y educación</p>
                    </div>
                  </div>
                </div>
                <div className="speech-bubble">
                  <div className="speech-bubble-content teal-overlay">
                    <div className="speech-bubble-placeholder">
                      <i className="fas fa-heart fa-3x"></i>
                      <p>Red de apoyo</p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          
          <Row>
            <Col lg={12}>
              <div className="progress-line"></div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Lower Part - Purple Background */}
      <div className="hero-lower">
        <div className="hero-lower-overlay"></div>
        <Container>
          <div className="scroll-indicator">
            <div className="scroll-circle" onClick={scrollToNext}>
              <i className="fas fa-chevron-down scroll-arrow"></i>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default HeroSection;

