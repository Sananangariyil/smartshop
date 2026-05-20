import axios from "axios";
import { use } from "react";
import { useEffect, useState } from "react";
import { Card, Row, Col, Container, Button, Navbar, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

function Allproducts() {
  const [products, setProducts] = useState([]);

  const id=localStorage.getItem('shopid')
  // console.log(id,"shopppiid");

  const fetchdata = async () => {
    const result = await axios.get(`http://localhost:5000/product/allproducts/${id}`);
    // console.log(result,"view");
    setProducts(result.data.result); 
    console.log(result.data.result,"resultttt");
    
  };


useEffect(()=>{
    fetchdata();
  }, []);

  return (
  <div>

    <div>
        <Navbar  expand="lg">
        <Container>
          <Navbar.Brand href="/userdashboard">products</Navbar.Brand>
          <Navbar.Toggle />
            <Navbar.Collapse>
             <Nav className="ms-auto">
              <Nav.Link href="/userdash">Home</Nav.Link>
            </Nav>
          </Navbar.Collapse>

        </Container>
      </Navbar>

    </div>
      <Container className="mt-4">
      <Row>
        {products.map((a) => (
          <Col md={4} key={a._id} className="mb-4">
            
            <Card className="h-100 shadow-sm bg-dark text-light">
              
              <Card.Img
                variant="top"
                src={`http://localhost:5000/uploads/${a.productimg}`}
                height="200"
                style={{ objectFit: "cover", padding:"10px", borderRadius:"20px"}}
              />

              <Card.Body className="d-flex flex-column">
                <Card.Title>{a.productname}</Card.Title>
               
                <h5>₹ {a.productprice}</h5>

                <div className="mb-2">

    <strong>
      Rating:
    </strong>

    {

      a.reviews?.length > 0 ?

      (

        (
          a.reviews.reduce(

            (total, item) =>

              total + item.rating,

            0

          )

          /

          a.reviews.length

        ).toFixed(1)

      )

      :

      " No Ratings"

    }

    ⭐

  </div>

  <div
    style={{
      maxHeight: "120px",
      overflowY: "auto",
      marginBottom: "10px"
    }}
  >

    {

      a.reviews?.length > 0 ?

      (

        a.reviews.map((r, index) => (

          <div
            key={index}
            className="border rounded p-2 mb-2 bg-light text-dark"
          >

            <strong>
              {r.username}
            </strong>

            <div>
              ⭐ {r.rating}
            </div>

            <div>
              {r.review}
            </div>

          </div>

        ))
      )

      :

      (

        <p>
          No Reviews Yet
        </p>

      )
    }

  </div>



               <Row >
                <Col><Link to={`/order/${a._id}`} >
                  <Button variant="primary"  >Order Now</Button >
                  </Link>
                </Col>
               </Row>
              </Card.Body>

            </Card>

          </Col>
        ))}
      </Row>
    </Container>
  </div>
  );
}

export default Allproducts;