import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Navbarr() {

  return (
    <div>
      <Navbar collapseOnSelect expand="lg" className=" navmain">
      <Container>
        <Navbar.Brand href="#home">SMART SHOP</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          </Nav>
          <Nav>
            <NavDropdown
              title={<span style={{ color: "blue" }}>Sign</span>}
              className="custom-dropdown">
              <NavDropdown.Item href="/usereg">User Sign</NavDropdown.Item>
              <NavDropdown.Item href="/shopreg">Shop Sign</NavDropdown.Item>
              {/* <NavDropdown.Item href="/delivaryreg">Delivary Sign</NavDropdown.Item> */}

            </NavDropdown>
            <Nav.Link eventKey={2} href="./log" className='text-success'>
              LOGIN
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <div className='maindiv'></div>
    </div>
  )
}

export default Navbarr
