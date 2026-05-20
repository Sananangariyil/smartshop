import axios from "axios";
import React, {useState} from "react";
import {Container,Form,Button,Card,Row,Col} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Deliveryreg() {

  const [delname,setName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");
  const [password,setPassword] = useState("");
  const [vehicle,setVehicle] = useState("");
  const navigate=useNavigate();

  const id=localStorage.getItem('shopid')
  const registerDelivery = async (e) => {
    e.preventDefault();

    try {
        const body = {delname,email,phone,address,password,vehicle,shopid:id};
        const result = await axios.post("http://localhost:5000/delivery/register",body);
        console.log(result);

        alert("Registration successful");
        navigate('/shopdash')
      } 
    catch (error) {
        console.log(error);

        alert("Registration failed");

      }
    };

  return (
    <>
    {/* <Navbar collapseOnSelect expand="lg" className="navmain">
      <Container>
        <Navbar.Brand href="/">USER REGISTER</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          </Nav>
          <Nav>
            <Nav.Link eventKey={2} href="./log" className='text-success'>
              LOGIN
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar> */}

    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow p-4">
            <h3 className="text-center mb-4">Delivery Registration</h3>
            <Form onSubmit={registerDelivery}>

              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control value={name} onChange={(e) =>
                    setName(e.target.value)}/>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) =>
                    setEmail( e.target.value)}/>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control value={phone} onChange={(e) =>
                    setPhone(e.target.value)}/>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control as="textarea" rows={3}value={address} onChange={(e) =>
                    setAddress(e.target.value )}/>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Vehicle Number</Form.Label>
                <Form.Control value={vehicle} onChange={(e) =>
                    setVehicle(e.target.value)}/>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label> Password</Form.Label>
                <Form.Control type="password" value={password} onChange={(e) =>
                    setPassword( e.target.value)}/>
              </Form.Group>

              <Button type="submit" className="w-100">Register</Button>

            </Form>
          </Card>
        </Col>
     </Row>
    </Container>
    </>
  );
}

export default Deliveryreg;