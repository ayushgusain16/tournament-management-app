import React from 'react'
import { Form, Button, Card, Container, Row, Col } from 'react-bootstrap';


const FormComponent = () => {
  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "calc(100vh - 120px)" }}>
      <Row className="w-100">
        <Col md={6} lg={4} className="mx-auto">
          <Card className="shadow p-4">
            <Card.Body>
              <Card.Title className="text-center mb-4">Enter Details</Card.Title>
              <Form autoComplete="off">
                <Form.Group as={Row} className="mb-3" controlId="name">
                  <Form.Label column sm={4}>
                    Name:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" placeholder="Enter name" />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3" controlId="age">
                  <Form.Label column sm={4}>
                    Age:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" placeholder="Enter age" />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3" controlId="department">
                  <Form.Label column sm={4}>
                    Department:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" placeholder="Enter department" />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3" controlId="salary">
                  <Form.Label column sm={4}>
                    Salary:
                  </Form.Label>
                  <Col sm={8}>
                    <Form.Control type="text" placeholder="Enter salary" />
                  </Col>
                </Form.Group>
                
                <div className="d-flex justify-content-center gap-2">
                  <Button variant="primary" type="submit">Save</Button>
                  <Button variant="secondary">Cancel</Button>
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
