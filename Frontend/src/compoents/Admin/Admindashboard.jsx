import React from 'react'
import { Container, Row, Col, Navbar, Nav, Card } from 'react-bootstrap'

function Admindashboard() {
  return (
    <div>

      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand >Admin Dashboard</Navbar.Brand>
          <Nav>
            <Nav.Link href='/' className='text-danger'>Logout</Nav.Link>
            {/* <Nav.Link>AddProduct</Nav.Link> */}
          </Nav>
        </Container>
      </Navbar>

      <Container fluid>
        <Row>

          <Col md={2} className="bg-light vh-100 p-3">
            <Nav className="flex-column">
              <Nav.Link>Dashboard</Nav.Link>
              <Nav.Link href='/manageuser'>Manage Users</Nav.Link>
              <Nav.Link href='/manageshop'>Manage Shops</Nav.Link>
              <Nav.Link>Reports</Nav.Link>
            </Nav>
          </Col>

          <Col md={10} className="p-4">
            <Row>

              <Col md={4}>
                <Card className="shadow">
                  <Card.Body>
                    <Card.Title>Total Users</Card.Title>
                    <h2>100</h2>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="shadow">
                  <Card.Body>
                    <Card.Title>Total Shops</Card.Title>
                    <h2>50</h2>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="shadow">
                  <Card.Body>
                    <Card.Title>Total Orders</Card.Title>
                    <h2>120</h2>
                  </Card.Body>
                </Card>
              </Col>

            </Row>
          </Col>

        </Row>
      </Container>

    </div>
  )
}

export default Admindashboard