import React, { useState } from 'react';
import { Container, Row, Col, Nav, Tab, Form, Button, Card, Badge, InputGroup } from 'react-bootstrap';
import Header from './Header';
import Footer from './Footer';
import './CentroInformacionSegura.css';

const CentroInformacionSegura = () => {
  const [activeTab, setActiveTab] = useState('ver-documentos');
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Guía de Empoderamiento Digital.pdf',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      category: 'Capacitación',
      status: 'Procesado'
    },
    {
      id: 2,
      name: 'Manual de Seguridad en Línea.docx',
      size: '1.8 MB',
      uploadDate: '2024-01-10',
      category: 'Seguridad',
      status: 'Procesado'
    },
    {
      id: 3,
      name: 'Recursos para Emprendimiento.pdf',
      size: '3.2 MB',
      uploadDate: '2024-01-08',
      category: 'Emprendimiento',
      status: 'Procesando'
    }
  ]);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadCategory, setUploadCategory] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [availableCategories, setAvailableCategories] = useState([
    'Capacitación',
    'Seguridad',
    'Emprendimiento',
    'Derechos Digitales',
    'Recursos',
    'General'
  ]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadFile(file);
    }
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    if (value === 'crear-nueva') {
      setIsCreatingCategory(true);
      setUploadCategory('');
    } else {
      setIsCreatingCategory(false);
      setUploadCategory(value);
      setNewCategory('');
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (uploadFile) {
      let finalCategory = uploadCategory;
      
      // Si se está creando una nueva categoría
      if (isCreatingCategory && newCategory.trim()) {
        finalCategory = newCategory.trim();
        // Agregar la nueva categoría a la lista si no existe
        if (!availableCategories.includes(finalCategory)) {
          setAvailableCategories([...availableCategories, finalCategory]);
        }
      }
      
      const newDocument = {
        id: documents.length + 1,
        name: uploadFile.name,
        size: `${(uploadFile.size / 1024 / 1024).toFixed(2)} MB`,
        uploadDate: new Date().toISOString().split('T')[0],
        category: finalCategory || 'General',
        status: 'Procesando'
      };
      setDocuments([newDocument, ...documents]);
      setUploadFile(null);
      setUploadCategory('');
      setNewCategory('');
      setIsCreatingCategory(false);
      e.target.reset();
      alert('Documento subido exitosamente. Se procesará para el RAG.');
    }
  };

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    if (status === 'Procesado') {
      return <Badge bg="success">Procesado</Badge>;
    } else if (status === 'Procesando') {
      return <Badge bg="warning">Procesando</Badge>;
    }
    return <Badge bg="secondary">Pendiente</Badge>;
  };

  return (
    <div className="centro-info-page">
      <Header />
      <div className="centro-info-content">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="centro-info-header">
                <h1 className="centro-info-title">Centro de Información Segura</h1>
                <p className="centro-info-subtitle">
                  Repositorio de documentos para el sistema RAG de Mujer Digital
                </p>
              </div>

              <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                <Nav variant="tabs" className="centro-info-tabs">
                  <Nav.Item>
                    <Nav.Link eventKey="ver-documentos">
                      <i className="fas fa-folder-open me-2"></i>
                      Ver Documentos
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="subir-documentos">
                      <i className="fas fa-upload me-2"></i>
                      Subir Documentos
                    </Nav.Link>
                  </Nav.Item>
                </Nav>

                <Tab.Content>
                  <Tab.Pane eventKey="ver-documentos">
                    <div className="documents-section">
                      <Row className="mb-4">
                        <Col md={6}>
                          <InputGroup>
                            <InputGroup.Text>
                              <i className="fas fa-search"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              placeholder="Buscar documentos por nombre o categoría..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                            />
                          </InputGroup>
                        </Col>
                        <Col md={6} className="text-md-end mt-3 mt-md-0">
                          <div className="documents-count">
                            {filteredDocuments.length} documento{filteredDocuments.length !== 1 ? 's' : ''} encontrado{filteredDocuments.length !== 1 ? 's' : ''}
                          </div>
                        </Col>
                      </Row>

                      <Row>
                        {filteredDocuments.length > 0 ? (
                          filteredDocuments.map((doc) => (
                            <Col key={doc.id} lg={4} md={6} className="mb-4">
                              <Card className="document-card">
                                <Card.Body>
                                  <div className="document-icon">
                                    <i className="fas fa-file-pdf"></i>
                                  </div>
                                  <Card.Title className="document-name">
                                    {doc.name}
                                  </Card.Title>
                                  <div className="document-info">
                                    <div className="document-detail">
                                      <i className="fas fa-tag me-2"></i>
                                      <span>{doc.category}</span>
                                    </div>
                                    <div className="document-detail">
                                      <i className="fas fa-hdd me-2"></i>
                                      <span>{doc.size}</span>
                                    </div>
                                    <div className="document-detail">
                                      <i className="fas fa-calendar me-2"></i>
                                      <span>{doc.uploadDate}</span>
                                    </div>
                                  </div>
                                  <div className="document-status">
                                    {getStatusBadge(doc.status)}
                                  </div>
                                </Card.Body>
                                <Card.Footer className="document-actions">
                                  <Button variant="outline-primary" size="sm" className="me-2">
                                    <i className="fas fa-download me-1"></i>
                                    Descargar
                                  </Button>
                                  <Button variant="outline-danger" size="sm">
                                    <i className="fas fa-trash me-1"></i>
                                    Eliminar
                                  </Button>
                                </Card.Footer>
                              </Card>
                            </Col>
                          ))
                        ) : (
                          <Col lg={12}>
                            <div className="no-documents">
                              <i className="fas fa-folder-open"></i>
                              <p>No se encontraron documentos</p>
                            </div>
                          </Col>
                        )}
                      </Row>
                    </div>
                  </Tab.Pane>

                  <Tab.Pane eventKey="subir-documentos">
                    <div className="upload-section">
                      <Row className="justify-content-center">
                        <Col lg={8}>
                          <Card className="upload-card">
                            <Card.Body>
                              <h3 className="upload-title">
                                <i className="fas fa-cloud-upload-alt me-2"></i>
                                Subir Nuevo Documento
                              </h3>
                              <p className="upload-description">
                                Los documentos que subas aquí serán procesados y agregados a la base de datos del RAG,
                                permitiendo que el agente de IA pueda utilizarlos para generar respuestas.
                              </p>

                              <Form onSubmit={handleUpload}>
                                <Form.Group className="mb-4">
                                  <Form.Label>
                                    <strong>Seleccionar Archivo</strong>
                                  </Form.Label>
                                  <Form.Control
                                    type="file"
                                    accept=".pdf,.doc,.docx,.txt"
                                    onChange={handleFileChange}
                                    required
                                  />
                                  <Form.Text className="text-muted">
                                    Formatos permitidos: PDF, DOC, DOCX, TXT (Máximo 10 MB)
                                  </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                  <Form.Label>
                                    <strong>Categoría</strong>
                                  </Form.Label>
                                  <Form.Select
                                    value={isCreatingCategory ? 'crear-nueva' : uploadCategory}
                                    onChange={handleCategoryChange}
                                  >
                                    <option value="">Seleccionar categoría...</option>
                                    {availableCategories.map((cat) => (
                                      <option key={cat} value={cat}>
                                        {cat}
                                      </option>
                                    ))}
                                    <option value="crear-nueva">
                                      + Crear nueva categoría
                                    </option>
                                  </Form.Select>
                                  {isCreatingCategory && (
                                    <Form.Control
                                      type="text"
                                      placeholder="Escribe el nombre de la nueva categoría"
                                      value={newCategory}
                                      onChange={(e) => setNewCategory(e.target.value)}
                                      className="mt-3"
                                      required
                                    />
                                  )}
                                </Form.Group>

                                {uploadFile && (
                                  <div className="file-preview mb-4">
                                    <div className="file-preview-content">
                                      <i className="fas fa-file me-2"></i>
                                      <span>{uploadFile.name}</span>
                                      <span className="file-size">
                                        ({(uploadFile.size / 1024 / 1024).toFixed(2)} MB)
                                      </span>
                                    </div>
                                  </div>
                                )}

                                <div className="upload-actions">
                                  <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    className="btn-teal"
                                    disabled={!uploadFile || (isCreatingCategory && !newCategory.trim())}
                                  >
                                    <i className="fas fa-upload me-2"></i>
                                    Subir Documento
                                  </Button>
                                  {uploadFile && (
                                    <Button
                                      type="button"
                                      variant="outline-secondary"
                                      size="lg"
                                      onClick={() => {
                                        setUploadFile(null);
                                        setUploadCategory('');
                                        setNewCategory('');
                                        setIsCreatingCategory(false);
                                      }}
                                    >
                                      Cancelar
                                    </Button>
                                  )}
                                </div>
                              </Form>
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                    </div>
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </Col>
          </Row>
        </Container>
      </div>
      <Footer />
    </div>
  );
};

export default CentroInformacionSegura;

