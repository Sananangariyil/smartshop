import axios from 'axios';
import React, { useEffect } from 'react'
import { Container, Row, Col, Navbar, Nav, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom';

function Userdashboard() {
  let id=localStorage.getItem('userlogid')
  console.log(id,'logguser');

  const fetchData=async()=>{
    try {
      const user=await axios.get(`http://localhost:5000/user/usergetid/${id}`)
    console.log(user,'user idd');
    localStorage.setItem('userid',user.data.data._id)
    localStorage.setItem('username',user.data.data.username)

    } catch (error) {
      console.log(error);
      
    }
    
  }
  useEffect(()=>{
    fetchData()
  })

  return (
    <div>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>User Dashboard</Navbar.Brand>
          <Nav>
            <Nav.Link href='/'>Logout</Nav.Link>
            <Nav.Link href='/allproduct'>AllThings</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Row>
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>
                <Link to={'/productdeliverd'} style={{
                     textDecoration: "none",color: "black"}}>
                My Orders</Link></Card.Title>
                <h3>12</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Wishlist</Card.Title>
                <h3>5</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Profile</Card.Title>
                <h3>View</h3>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>

    </div>
  )
}

export default Userdashboard