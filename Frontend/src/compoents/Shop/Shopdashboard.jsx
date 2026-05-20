import axios from 'axios';
import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Shopdashboard() {
  let id=localStorage.getItem('shoplogid')
  // console.log(id);
  
  const fetchdata=async()=>{
   try {
     const response=await axios.get(`http://localhost:5000/shop/shopgetid/${id}`)
     console.log(response,"gettt")
     localStorage.setItem('shopid',response.data.data._id)
   
    
     } catch (error) {
       console.log(error,"shoppp errr");
   }
  }

   useEffect(()=>{
    fetchdata()
   },[])
  return (
    <div>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand href='/'>Shop Dashboard</Navbar.Brand>
          <Nav>
            <Nav.Link>Profile</Nav.Link>
            <Nav.Link className='text-danger' href='/'>Logout</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container fluid>
        <Row>
          <Col md={2} className="sidebar bg-light vh-100 p-3">
            <h5 className="fw-bold">Menu</h5>
            <Nav className="flex-column">
              <Nav.Link>Dashboard</Nav.Link>
              <Nav.Link href='/addprdct'>Products</Nav.Link>
              <Nav.Link href='/statusprdct'>Orders</Nav.Link>
              <Nav.Link href='/delivaryreg'>Delivary</Nav.Link>
              <Nav.Link href='/viewdelivary'>Boys</Nav.Link>
            </Nav>
          </Col>

          <Col md={10} className="p-4">
            <h3 className="mb-4">Dashboard</h3>
            <Row>
              <Col md={4} >
                <Card className="shadow">
                  <Card.Body>
                  <Card.Title>
                    <Link to="/productview" style={{
                     textDecoration: "none",color: "black"}}>
                      All Products</Link>
                  </Card.Title>
                    <h2>.</h2>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="shadow">
                  <Card.Body>
                    <Card.Title>Total Orders</Card.Title>
                    <h2>75</h2>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card className="shadow">
                  <Card.Body>
                    <Card.Title>Total Customers</Card.Title>
                    <h2>50</h2>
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

export default Shopdashboard