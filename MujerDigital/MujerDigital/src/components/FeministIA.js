import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import Header from './Header';
import Footer from './Footer';
import './FeministIA.css';

const FeministIA = () => {
  const [question, setQuestion] = useState('');
  const [responses, setResponses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Respuestas de ejemplo para demostración
  const exampleResponses = [
    {
      answer: "Sí, es posible separar documentos por clientes en la aplicación Documentos de Mujer Digital. Ofrecemos varias funcionalidades para organizar y gestionar tus archivos de manera eficiente, incluyendo la separación por clientes.\n\nPuedes lograr esto de varias maneras:\n\n• **Asignar a Contactos:** Puedes asignar documentos directamente a usuarios, clientes o proveedores. Esto significa que cada documento puede tener un cliente específico asociado como su contacto principal.\n\n• **Carpetas y Espacios de Trabajo:** Puedes organizar tus documentos en carpetas jerárquicas y espacios de trabajo. Podrías crear una estructura de carpetas donde cada cliente tenga su propia carpeta o subcarpeta para almacenar sus documentos.\n\n• **Etiquetas (Tags):** La aplicación permite asignar múltiples etiquetas a los documentos. Podrías usar etiquetas con los nombres de tus clientes o categorías relacionadas con ellos para facilitar la búsqueda y filtrado.\n\n• **Derechos de Acceso:** Los derechos de acceso son personalizables por carpeta, lo que te permite controlar quién puede ver o editar los documentos de clientes específicos.",
      sources: [
        "Documentos | Características | Mujer Digital",
        "Mujer Digital - Software de Gestión de Documentos",
        "Documentación Mujer Digital 2024",
        "Mujer Digital | Proyecto de Gestión de Documentos"
      ]
    },
    {
      answer: "El Centro de Información Segura de Mujer Digital ofrece recursos especializados en empoderamiento digital para mujeres. Nuestros documentos cubren temas como:\n\n• Capacitación en herramientas digitales básicas\n• Guías de seguridad en línea\n• Recursos para emprendimiento digital\n• Información sobre derechos digitales\n• Herramientas de auto-empoderamiento\n\nTodos nuestros recursos están diseñados específicamente para apoyar a mujeres de 35 a 70 años en su proceso de inclusión digital.",
      sources: [
        "Centro de Información Segura - Guía de Recursos",
        "Manual de Empoderamiento Digital - Mujer Digital",
        "Documentación de Capacitación 2024"
      ]
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    
    // Simular una respuesta después de un breve delay
    setTimeout(() => {
      const randomResponse = exampleResponses[Math.floor(Math.random() * exampleResponses.length)];
      setResponses([...responses, {
        question: question,
        answer: randomResponse.answer,
        sources: randomResponse.sources,
        timestamp: new Date()
      }]);
      setQuestion('');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="feminist-ia-page">
      <Header />
      <div className="feminist-ia-content">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10} xl={9}>
              <div className="ai-chat-container">
                <h1 className="ai-question-title">
                  ¿En qué podemos acompañarte el día de hoy?
                </h1>
                <p className="ai-disclaimer">
                  Respuestas basadas únicamente en documentos del Centro de Información Segura.
                </p>
                
                {/* Área de respuestas */}
                <div className="responses-container">
                  {responses.map((response, index) => (
                    <div key={index} className="response-card">
                      <div className="user-question">
                        <strong>Tu pregunta:</strong> {response.question}
                      </div>
                      <div className="ai-answer">
                        <div className="answer-content">
                          {response.answer.split('\n').map((paragraph, pIndex) => {
                            if (paragraph.trim() === '') return <br key={pIndex} />;
                            if (paragraph.startsWith('•')) {
                              return (
                                <div key={pIndex} className="answer-bullet">
                                  {paragraph}
                                </div>
                              );
                            }
                            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                              return (
                                <strong key={pIndex} className="answer-heading">
                                  {paragraph.replace(/\*\*/g, '')}
                                </strong>
                              );
                            }
                            return (
                              <p key={pIndex} className="answer-paragraph">
                                {paragraph}
                              </p>
                            );
                          })}
                        </div>
                        <div className="sources-section">
                          <strong className="sources-title">Fuentes:</strong>
                          <ul className="sources-list">
                            {response.sources.map((source, sIndex) => (
                              <li key={sIndex} className="source-item">
                                {source}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="loading-indicator">
                      <div className="spinner"></div>
                      <span>Generando respuesta...</span>
                    </div>
                  )}
                </div>
                
                <Form onSubmit={handleSubmit} className="ai-input-form">
                  <InputGroup className="ai-input-group">
                    <Form.Control
                      type="text"
                      placeholder="Pregúntale a la IA de Mujer Digital"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      className="ai-input"
                      disabled={isLoading}
                    />
                    <Button 
                      type="submit" 
                      className="ai-send-button"
                      disabled={!question.trim() || isLoading}
                    >
                      <i className="fas fa-paper-plane"></i>
                    </Button>
                  </InputGroup>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
};

export default FeministIA;

