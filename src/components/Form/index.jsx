import React, { useState } from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";
import { useEmployees } from "../../context/EmployeeContext";
import { useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

const FormComponent = () => {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    department: '',
    salary: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEmployee = {
      ...formData,
      age: parseInt(formData.age)
    };
    addEmployee(newEmployee);
    handleClear();
    navigate('/table');
  };

  const handleClear = () => {
    setFormData({
      name: '',
      age: '',
      department: '',
      salary: ''
    });
  };
  return (
        <Container className={`d-flex justify-content-center align-items-center ${styles.formContainer}`}>
      <Row className="w-100">
        <Col md={6} lg={4} className="mx-auto">
          <Card className="shadow p-4">
            <Card.Body>
              <Card.Title className="text-center mb-4">Enter Details</Card.Title>
              <Form autoComplete="off" onSubmit={handleSubmit}>
                <Form.Group as={Row} className="mb-3" controlId="name">
                  <Form.Label column sm={4}>
                    Name:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter name" 
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3" controlId="age">
                  <Form.Label column sm={4}>
                    Age:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control 
                      type="number" 
                      placeholder="Enter age" 
                      value={formData.age}
                      onChange={(e) => handleChange('age', e.target.value)}
                      required
                      min="16"
                      max="100"
                    />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3" controlId="department">
                  <Form.Label column sm={4}>
                    Department:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter department" 
                      value={formData.department}
                      onChange={(e) => handleChange('department', e.target.value)}
                      required
                    />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3" controlId="salary">
                  <Form.Label column sm={4}>
                    Salary:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter salary" 
                      value={formData.salary}
                      onChange={(e) => handleChange('salary', e.target.value)}
                      required
                    />
                  </Col>
                </Form.Group>

                <div className="d-flex justify-content-center gap-2">
                  <Button variant="primary" type="submit">Save</Button>
                  <Button variant="secondary" type="button" onClick={handleClear}>Clear</Button>
                </div>
                
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default FormComponent
