import React, { useState } from 'react'
import Form from 'react-bootstrap/Form'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Row, Col, Button } from 'react-bootstrap'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email,setloginname]=useState()
  const [password,setloginpass]=useState()
  const navigate=useNavigate()

  const loginsubmittion=async(event)=>{
    event.preventDefault()

    const body={email,password}
    // console.log(body);
     
    try {
      const result=await axios.post('http://localhost:5000/login/loginid',body)
      console.log(result.data,'dataa');
      
      if(result.data.loginuser.role === 'shop'){
        localStorage.setItem('shoplogid',result.data.loginuser._id)
        navigate('/shopdash')
      }
      if(result.data.loginuser.role ==='user'){
        localStorage.setItem('userlogid',result.data.loginuser._id)
        navigate('/userdash')
      }
      if(result.data.loginuser.role ==='admin'){
        navigate('/admindash')
      }
      if(result.data.loginuser.role ==='delivary'){
        localStorage.setItem('delivarylogid',result.data.loginuser._id)
        navigate('/delivarydash')
      }
    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <>
    <div className='maindiv'>

    <Navbar collapseOnSelect expand="lg" className=" navmain">
      <Container>
        <Navbar.Brand href="/">SMART SHOP</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          </Nav>
          <NavDropdown
              title={<span style={{ color: "blue" }}>Sign</span>}
              className="custom-dropdown">
              <NavDropdown.Item href="/usereg">User Sign</NavDropdown.Item>
              <NavDropdown.Item href="/shopreg">Shop Sign</NavDropdown.Item>
            </NavDropdown>
          {/* <Nav>
            <Nav.Link href="./reg" className='text-primary'>SIGN IN</Nav.Link>
            <Nav.Link eventKey={2} href="./log" className='text-success'>
              LOGIN
            </Nav.Link>
          </Nav> */}
        </Navbar.Collapse>
      </Container>
    </Navbar>

      <Container fluid className="loginpage">
      <Row className="justify-content-center align-items-center vh-100">
        <Col md={4} sm={8} xs={10}>

          <Form className='formdiv p-4 shadow' onSubmit={loginsubmittion}>
            <h3 className="text-center mb-4 text-light">LOGIN</h3>
            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>USER NAME :</b></Form.Label>
              <Form.Control type="email" placeholder="Enter username" 
              onChange={(a)=>setloginname(a.target.value)}/>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>PASSWORD :</b></Form.Label>
              <Form.Control type="password" placeholder="Enter password" 
              onChange={(a)=>setloginpass(a.target.value)}/>
            </Form.Group>

            <div className="d-grid">
              <Button variant="success" type='submit'>LOGIN</Button>
            </div>

          </Form>

        </Col>

      </Row>

    </Container>
    </div>
    </>
  )
}

export default Login
