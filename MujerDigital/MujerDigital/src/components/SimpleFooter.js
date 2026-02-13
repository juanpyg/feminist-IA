import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './SimpleFooter.css';

const SimpleFooter = () => {
  return (
    <footer className="simple-footer">
      <Container>
        <Row>
          <Col lg={12} className="text-center">
            <p className="footer-slogan">Todxs unidos, todxs conectados</p>
            <div className="footer-icons">
              <i className="fas fa-smile footer-icon"></i>
              <i className="far fa-meh footer-icon"></i>
              <i className="fas fa-heart footer-icon"></i>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default SimpleFooter;

