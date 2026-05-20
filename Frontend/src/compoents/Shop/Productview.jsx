import axios from "axios";
import { useEffect, useState } from "react";
import { Card, Row, Col, Container, Button, Navbar, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

function Productview() {
  const [products, setProducts] = useState([]);

  const id=localStorage.getItem('shopid')
  // console.log(id,'log');

  const fetchData = async () => {
    const res = await axios.get(`http://localhost:5000/product/getproduct/${id}`);
    setProducts(res.data); 
  };


  const deleteProduct = async (
  id
) => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this product?"
    );

  if (!confirmDelete) {

    return;

  }

  try {

    await axios.delete(
      `http://localhost:5000/product/deleteproduct/${id}`
    );

    alert(
      "Product deleted successfully"
    );

    fetchData();

  } catch (error) {

    console.log(error);

  }

};

  useEffect(() => {
    fetchData();
  },[]);

  return (
    <>
    <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">PRODUCT</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="/shopdash">Home</Nav.Link>
              <Nav.Link href="/addprdct">Products Add</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    <Container className="mt-4">
      <Row>
        {products.map((a) => (
          <Col md={4} key={a._id} className="mb-4">
            
            <Card className="h-100 shadow-sm">
              
              <Card.Img
                variant="top"
                src={`http://localhost:5000/uploads/${a.productimg}`}
                height="200"
                style={{ objectFit: "cover", padding:"10px"}}
              />

              <Card.Body className="d-flex flex-column">
                <Card.Title>{a.productname}</Card.Title>
                <Card.Text className="flex-grow-1">
                  {a.productdscrb}
                </Card.Text>

                <h5>₹ {a.productprice}</h5>
                <p>Stock: {a.productqnty}</p>

                <div className="d-grid gap-2 mt-auto">
                  <div className="d-flex gap-2">

                    <Link to={`/viewedit/${a._id}`} className="w-50">
                      <Button variant="primary" className="w-100 h-100">
                        Edit
                      </Button>
                    </Link>

                    <Button variant="danger" onClick={() =>
                      deleteProduct(a._id)}>
                      Delete</Button>
                  </div>
                </div>
                
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    </>

  );
}

export default Productview;