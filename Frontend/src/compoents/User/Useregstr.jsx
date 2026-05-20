import React, { useState } from 'react'
import Form from 'react-bootstrap/Form'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Row, Col, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Useregstr() {
    const [username,setusername]=useState()
    const [useremail,setuseremail]=useState()
    const [userph,setuserph]=useState()
    const [userpass,setuserpass]=useState()
    const navigate=useNavigate()
    
  const useregister=async(event)=>{
    event.preventDefault()
    const form = event.currentTarget
    const body={username,useremail,userph,userpass}
   console.log(body);
   
   
   if (!username || !useremail || !userph || !userpass) {
   alert("Please fill all fields");
   return;
  }

  if (userph.length !== 10) {
    alert("Phone number must be exactly 10 digits");
    return;
  }

  const confirmEdit = window.confirm("Are you sure you want to update this shop?");
  if (!confirmEdit) {
    return;
  }
   
    try {
      // console.log(username);
      const result=await axios.post("http://localhost:5000/user/register",body)
      console.log(result,'sasas');
      navigate('/')
      
    } catch (error) {
      console.log(error);
      
    }

  event.preventDefault()
  }

  return (
    <div>
      <div className='maindiv'>

    <Navbar collapseOnSelect expand="lg" className=" navmain">
      <Container>
        <Navbar.Brand href="/">USER REGISTER</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          </Nav>
          <Nav>
            {/* <Nav.Link href="./reg" className='text-primary'>SIGN IN</Nav.Link> */}
            <Nav.Link eventKey={2} href="./log" className='text-success'>
              LOGIN
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

      <Container fluid className="loginpage">
      <Row className="justify-content-center align-items-center vh-100">
        <Col md={4} sm={8} xs={10}>

          <Form className='formdiv p-4 shadow' onSubmit={useregister}>
            <h3 className="text-center mb-4 text-light">REGISTRATION</h3>
            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>USER NAME :</b></Form.Label>
              <Form.Control required type="text" placeholder="Enter username"
              onChange={(a)=>setusername(a.target.value)} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>EMAIL :</b></Form.Label>
              <Form.Control required type="text" placeholder="Enter email"
              onChange={(a)=>setuseremail(a.target.value)} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>PHONE NO :</b></Form.Label>
              <Form.Control required type="number" placeholder="Enter phone no." 
              onChange={(a)=>setuserph(a.target.value)}/>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>PASSWORD :</b></Form.Label>
              <Form.Control required type="password" placeholder="Enter password" 
              onChange={(a)=>setuserpass(a.target.value)}/>
            </Form.Group>

            <div className="d-grid">
              <Button variant="success" type='submit'>REGISTERD</Button>
            </div>

          </Form>

        </Col>

      </Row>

    </Container>
    </div>
    </div>
  )
}

export default Useregstr;
