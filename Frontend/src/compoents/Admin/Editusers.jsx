import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Row, Col, Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Editusers() {
 const [username,setusername]=useState()
 const [userph,setuserph]=useState()
 const navigate=useNavigate()

 const id=useParams().id
 console.log(id);
 
if (!username || !userph ) {
    alert("Please fill all fields");
    return;
  }

  if (userph.length !== 10) {
    alert("Phone number must be exactly 10 digits");
    return;
  }

  const confirmEdit = window.confirm("Are you sure want to update this shop?");
  if (!confirmEdit) {
    return;
  }

 const fetchData=async()=>{
  try {
    const result=await axios.get(`http://localhost:5000/user/getmyusers/${id}`)
    console.log(result,'res');
    
    const myresult=result.data.user;
    setusername(myresult.username)
    setuserph(myresult.userph)

  } catch (error) {
    console.log(error);
    
  }
 }

 const useredit=async(event)=>{
     event.preventDefault()
     try {
       const body={username,userph}
       console.log(body,'lll');
       
       const result=await axios.put(`http://localhost:5000/user/getedituser/${id}`,body)
       console.log(result);
       navigate('/manageuser')
 
     } catch (error) {
       console.log(error);
       
     }
   }

 useEffect(()=>{
  fetchData()
 },[])
  return (
    <div>
      <div>

    <Navbar collapseOnSelect expand="lg" className=" navmain">
      <Container>
        <Navbar.Brand href="/manageuser">USER</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            </Nav>
            <Nav>
            <Nav.Link href="/manageshop" className='text-primary'>HOME</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

      <Container fluid className="loginpage">
      <Row className="justify-content-center align-items-center vh-100">
        <Col md={4} sm={8} xs={10}>

          <Form className='formdiv p-4 shadow'onSubmit={useredit}>
            <h3 className="text-center mb-4 text-light">EDIT THE USERS</h3>
            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>USER NAME :</b></Form.Label>
              <Form.Control  type="text" placeholder="Enter username"
              value={username} onChange={(e)=>setusername(e.target.value)} />
              <Form.Control.Feedback type="invalid">
                Please fill username
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className='text-light'><b>PHONE NO :</b></Form.Label>
              <Form.Control  type="number" placeholder="Enter phone no." 
              value={userph} onChange={(e)=>setuserph(e.target.value)}/>
              <Form.Control.Feedback type="invalid">
                Please fill userphone no.
              </Form.Control.Feedback>
            </Form.Group>

            <div className="d-grid">
              <Button variant="success" type='submit'>SAVED</Button>
            </div>

          </Form>

        </Col>

      </Row>

    </Container>
    </div>
    </div>
  )
}

export default Editusers
