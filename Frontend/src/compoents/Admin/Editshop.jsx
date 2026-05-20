import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Form, Button, Row, Col} from "react-bootstrap";
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function Editshop() {
    const [shopname,setshopname]=useState()
    const [owner,setowner]=useState()
    const [shoptype,setshoptype]=useState()
    const [phoneno,setphoneno]=useState()
    const [address,setaddress]=useState()
    const navigate=useNavigate()

    const id=useParams().id
    // console.log(id);

    const fetchdata=async()=>{
  
    try {
        const result=await axios.get(`http://localhost:5000/shop/getmyshop/${id}`)
        console.log(result,'dddf')
        
        const myshop=result.data.shop;
        
        setshopname(myshop.shopname || '')
        setowner(myshop.owner || '')
        setshoptype(myshop.shoptype || '')
        setphoneno(myshop.phoneno  || '')
        setaddress(myshop.address || '')
      
    } catch (error) {
      console.log(error);
      
    }
  }

  
  const shopedit=async(event)=>{
    event.preventDefault()

    if (!shopname || !owner || !shoptype || !phoneno || !address) {
    alert("Please fill all fields");
    return;
  }

  if (phoneno.length !== 10) {
    alert("Phone number must be exactly 10 digits");
    return;
  }

  const confirmEdit = window.confirm("Are you sure you want to update this shop?");
  if (!confirmEdit) {
    return;
  }

    try {
      // console.log('blahhh');
      
      const body={shopname,owner,shoptype,phoneno,address}
      console.log(body,'lll');
      
      const result=await axios.put(`http://localhost:5000/shop/geteditshop/${id}`,body)
      console.log(result);
      navigate('/manageshop')

    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(()=>{
    fetchdata()
  },[])
  return (
    <div>
            <Navbar collapseOnSelect expand="lg" className="bg-dark navmain">
      <Container>
        <Navbar.Brand>SMART SHOP</Navbar.Brand>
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

    <div>
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>

            <Form className="formdesign shadow p-2 mt-5" onSubmit={shopedit}>
              <h3 className="text-center text-light">EDIT THE SHOP</h3>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Shop Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter shop name"
                    value={shopname} onChange={(a)=>setshopname(a.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Owner Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter owner name"
                    value={owner} onChange={(a)=>setowner(a.target.value)} />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Shop Type</Form.Label>
                    <Form.Control type="text" placeholder="Enter shop type"
                    value={shoptype} onChange={(a)=>setshoptype(a.target.value)} />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold text-light">Phone Number</Form.Label>
                    <Form.Control type="number" placeholder="Enter phone number"
                    value={phoneno} onChange={(a)=>setphoneno(a.target.value)} />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label className="fw-bold text-light">Address</Form.Label>
                <Form.Control as="textarea" rows={2} placeholder="Enter address"
                value={address} onChange={(a)=>setaddress(a.target.value)} />
              </Form.Group>

              <div className="text-center">
                <Button variant="primary" className="registerbtn" type='submit'>
                  SAVED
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

export default Editshop
