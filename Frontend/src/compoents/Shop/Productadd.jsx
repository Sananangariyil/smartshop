import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Card, Navbar, Nav } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';

function Productadd() {
  const [productname, setproductname] = useState('');
  const [productimg, setproductimg] = useState(null);
  const [productdscrb, setproductdscrb] = useState('');
  const [productprice, setproductprice] = useState('');
  const [productqnty, setproductqnty] = useState('');
  const navigate = useNavigate();

  const id=localStorage.getItem('shopid')
  // console.log(id);

  const useproduct = async (event) => {
    event.preventDefault();

    const formdata = new FormData();

    if (!productname || !productimg || !productdscrb || !productprice || !productqnty) {
      alert('Please fill out all fields');
      return;
    }

    formdata.append('productname', productname);
    formdata.append('productdscrb', productdscrb);
    formdata.append('productprice', productprice);
    formdata.append('productqnty', productqnty);
    formdata.append('productimg', productimg);
    formdata.append('shopid',id)

    try {
      const response = await axios.post(
        'http://localhost:5000/product/addproduct',
        formdata,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      if (response.status === 200) {
        alert('Successfully added product');
        navigate('/productview');
      } else {
        alert('Error: ' + response.data.message);
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred: ' + error.message);
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">PRODUCT</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="/shopdash">Home</Nav.Link>
              <Nav.Link href="/productview">View Products</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="p-4 shadow">
              <h3 className="text-center mb-3">Add Product</h3>

              <Form onSubmit={useproduct}>
                <Form.Group className="mb-3">
                  <Form.Label>Product Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter product name"
                    value={productname}
                    onChange={(e) => setproductname(e.target.value)}
                  />
                </Form.Group>

                {/* Product Image */}
                <Form.Group className="mb-3">
                  <Form.Label>Product Image</Form.Label>
                  <Form.Control
                    type="file"
                    onChange={(e) => setproductimg(e.target.files[0])} // ✅ FIXED
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={productdscrb}
                    onChange={(e) => setproductdscrb(e.target.value)}
                  />
                </Form.Group>

                {/* Price */}
                <Form.Group className="mb-3">
                  <Form.Label>Price</Form.Label>
                  <Form.Control
                    type="number"
                    value={productprice}
                    onChange={(e) => setproductprice(e.target.value)}
                  />
                </Form.Group>

                {/* Quantity */}
                <Form.Group className="mb-3">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    value={productqnty}
                    onChange={(e) => setproductqnty(e.target.value)}
                  />
                </Form.Group>

                <Button type="submit" className="w-100">
                  Add Product
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Productadd;
