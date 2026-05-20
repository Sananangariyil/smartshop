import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';

function Registration() {
    const [shopname,setshopname]=useState()
    const [owner,setowner]=useState()
    const [shoptype,setshoptype]=useState()
    const [phoneno,setphoneno]=useState()
    const [email,setemail]=useState()
    const [pass,setpass]=useState()
    const [address,setaddress]=useState()
    const [pin,setpin]=useState()
    const [date,setdate]=useState()
    const navigate=useNavigate()
    // console.log('asdd');
    
    const formsubmition = async (event) => {
      event.preventDefault()
    const form = event.currentTarget
        // console.log("rrrr");
      const body={shopname,owner,shoptype,phoneno,email,pass,address,pin,date}
      
  
  if (!shopname || !owner || !shoptype || !phoneno || !email || !pass || !address || !pin || !date) {
    alert("Please fill all fields");
    return;
  }

  if (phoneno.length !== 10) {
    alert("Phone number must be exactly 10 digits");
    return;
  }
  
  if (pass.length !== 4) {
    alert("Password must be exactly 4 digits");
    return;
  }

  if (pin.length !== 6) {
    alert("Pin number must be exactly 6 digits");
    return;
  }

  const confirmEdit = window.confirm("Are you sure you want to update this shop?");
  if (!confirmEdit) {
    return;
  }
  
    try {
        // console.log(shopname,'shopname');
        // console.log(owner,"owner");
        
      const result=await axios.post('http://localhost:5000/shop/register',body)
      console.log(result,'eee');
      navigate("/")

    } catch (error) { 
      console.log(error)
    }
  
  event.preventDefault()
  }

  return (
    <div>
      <Navbar collapseOnSelect expand="lg" className="navmain">
      <Container>
        <Navbar.Brand href="/">SMART SHOP</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          </Nav>
          <Nav>
            {/* <Nav.Link href="#deets" className='text-primary'>SIGN IN</Nav.Link> */}
            <Nav.Link eventKey={2} href="./log" className='text-success'>
              LOGIN
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    <div className="maindiv">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>

            <Form className="formdesign shadow p-2 mt-5"  onSubmit={formsubmition}>
              <h3 className="text-center text-light">SHOP REGISTRATION</h3>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Shop Name</Form.Label>
                    <Form.Control required type="text" placeholder="Enter shop name"
                    onChange={(a)=>setshopname(a.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Owner Name</Form.Label>
                    <Form.Control required type="text" placeholder="Enter owner name"
                    onChange={(a)=>setowner(a.target.value)} />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Shop Type</Form.Label>
                    <Form.Control required type="text" placeholder="Enter shop type"
                    onChange={(a)=>setshoptype(a.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Phone Number</Form.Label>
                    <Form.Control required type="number" placeholder="Enter phone number"
                    onChange={(a)=>setphoneno(a.target.value)} />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Email</Form.Label>
                    <Form.Control required type="email" placeholder="Enter email"
                    onChange={(a)=>setemail(a.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Password</Form.Label>
                    <Form.Control required type="password" placeholder="Enter Password"
                    onChange={(a)=>setpass(a.target.value)} />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label className="fw-bold text-light">Address</Form.Label>
                <Form.Control required as="textarea" rows={2} placeholder="Enter address"
                onChange={(a)=>setaddress(a.target.value)} />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Pincode</Form.Label>
                    <Form.Control required type="number" placeholder="Enter pincode"
                    onChange={(a)=>setpin(a.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Registration Date</Form.Label>
                    <Form.Control required type="date"
                    onChange={(a)=>setdate(a.target.value)} />
                  </Form.Group>
                </Col>
              </Row>

              <div className="text-center">
                <Button variant="primary" className="registerbtn" type="submit">
                  Register
                </Button>
              </div>

            </Form>

          </Col>

        </Row>

      </Container>

    </div>
    </div>
  )
}

export default Registration

