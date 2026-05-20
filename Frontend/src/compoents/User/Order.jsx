import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {Button,Card,Col,Container,Nav,Navbar, Row} from 'react-bootstrap';
import { useParams } from 'react-router-dom';

function Order() {

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState("Confirm");
  const [phone,setphoneno] =useState();
  const [address,setaddress] =useState();

  const  id = useParams().id
//  console.log(id);
 
//   Get product details
  const fetchdata = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/product/singleorder/${id}`);
      setProduct(res.data.result);
      // console.log(res.data.result);
      

    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = product ? product.productprice * qty : 0;
//  console.log(product,'prdct');
 
  // Create booking
  const placeOrder = async () => {

    try {
      const userid = localStorage.getItem("userid");
      
      const body = {
        userid: userid,
        shopid: product.shopid,
        productid: product._id,
        qty: qty,
        totalprice: totalPrice,
        phone: phone,
        address: address    
      };

      console.log(body,'iiiiii');

      const res = await axios.post("http://localhost:5000/booking/order",body);
      console.log(res.data);
      alert("Order placed successfully");
      setStatus("Pending");

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchdata();
  }, []);
  return (
    <div>

      <Navbar className="bg-dark">
        <Container>
          <Navbar.Brand className="text-prime">
            Booking Page
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
             <Nav className="ms-auto">
              <Nav.Link href="/allproduct" className='text-light'>Home</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>


      <Container className="mt-5">

        {product && (
        
          <Row className="shadow rounded bg-light p-3 align-items-center">
          
            <Col xs={12} md={5} className="mb-4 mb-md-0">
        
              <img
                src={`http://localhost:5000/uploads/${product.productimg}`}
                alt=""
                className="img-fluid rounded w-100"
                style={{
                  height: "400px",
                  objectFit: "cover"
                }}
              />

            </Col>
              
            <Col xs={12} md={7}>
              
              <Card className="border-0">
              
                <Card.Body>
              
                  <Card.Title className="fs-2">
                    {product.productname}
                  </Card.Title>
              
                  <Card.Text>
                    {product.productdscrb}
                  </Card.Text>
              
                  <h5>
                    Price : ₹ {product.productprice}
                  </h5>
              
                  <h6 className="mt-2">
                    Available Quantity : {product.productqnty}
                  </h6>
              
                  <div className="mt-4">
              
                    <label className="fw-bold">
                      Select Quantity
                    </label>
              
                    <select
                      className="form-select mt-2"
                      value={qty}
                      onChange={(e) =>
                        setQty(Number(e.target.value))
                      }
                    >
                    
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                      <option value={4}>4</option>
                      <option value={5}>5</option>
                    
                    </select>
                    
                  </div>
                    
                  <div className="mt-3">
                    
                    <label className="fw-bold">
                      Phone Number
                    </label>
                    
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter phone number"
                      value={phone}
                      onChange={(e) =>
                        setphoneno(e.target.value)
                      }
                    />

                  </div>
                    
                  <div className="mt-3">
                    
                    <label className="fw-bold">
                      Address
                    </label>
                    
                    <textarea
                      className="form-control"
                      rows={3}
                      placeholder="Enter address"
                      value={address}
                      onChange={(e) =>
                        setaddress(e.target.value)
                      }
                    />

                  </div>
                    
                  <h4 className="mt-4">
                    Total : ₹ {totalPrice}
                  </h4>
                    
                  <Button
                    className="mt-3 w-100"
                    onClick={placeOrder}
                    disabled={status === "Pending"}
                  >
                  
                    {
                      status === "Pending"
                        ? "Pending"
                        : "Confirm Order"
                    }

                  </Button>
                  
                </Card.Body>
                  
              </Card>
                  
            </Col>
                  
          </Row>

        )}

      </Container>
      
    </div>
  );
}

export default Order;
