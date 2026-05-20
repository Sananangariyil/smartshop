import axios from 'axios';
import React, { useEffect } from 'react'
import { Container, Row, Col, Navbar, Nav, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom';

function Deliverydashboard() {
  const id=localStorage.getItem('delivarylogid')
  // console.log(id,'delivaryyy');
  
  const fetchdata = async()=>{
    try {
      const result=await axios.get(`http://localhost:5000/delivery/delivarygetid/${id}`)
      // console.log(result.data.data._id,'getiddelvry');
      localStorage.setItem('delivaryid',result.data.data._id)

    } catch (error) {
      console.log(error);
      
    }
  }
  useEffect(()=>{
    fetchdata()
  })
  return (
    <div>

      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Delivery Dashboard</Navbar.Brand>
          <Nav>
            <Nav.Link className='text-danger' href='/'>Logout</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Row>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title >
                  <Link to="/assignorders" style={{
                     textDecoration: "none",color: "black"}}>
                      Pending Deliveries</Link>
                </Card.Title>
                <h3>8</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Completed Deliveries</Card.Title>
                <h3>25</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Today's Delivery</Card.Title>
                <h3>5</h3>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

    </div>
  )
}

export default Deliverydashboard