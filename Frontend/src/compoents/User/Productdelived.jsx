import axios from "axios";
import React, {useEffect,useState} from "react";
import {Container,Table,Badge,Navbar,Nav,Button,Modal,Form} from "react-bootstrap";

function Productdeliverd() {
  const [orders, setOrders] = useState([]);
  const [show, setShow] = useState(false);
  const [productid, setProductid] = useState("");
  const [rating, setRating] = useState("");
  const [review, setReview] = useState("");

  const fetchOrders = async () => {
    try {
        const userid = localStorage.getItem("userid");
        const result = await axios.get( `http://localhost:5000/booking/userorders/${userid}`);
        setOrders(result.data.data);
        // console.log(result,'orderrrr');

      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    fetchOrders();
  }, []);

  const openReview = (id) => {
      setProductid(id);
      setShow(true);
    };

  const submitReview = async () => {
    try {
        const userid = localStorage.getItem("userid");
        const username = localStorage.getItem("username");
        // console.log(username,'username');
        

        await axios.put( `http://localhost:5000/product/review/${productid}`,
          {userid,username,rating,review});

        alert("Review Added");
        setShow(false);

      } catch (error) {
        console.log(error);

      }
    };

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>My Orders</Navbar.Brand>
          <Nav>
            <Nav.Link href="/userdash">
              Home
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>No</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Delivery Boy</th>
              <th>Status</th>
              <th>Review</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((item, index) => (
                <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>{item.productid?.productname}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.totalprice}</td>
                    <td>{item.delivary?.name || "not assigned"}</td>
                    <td>{item.status ==="Pending" && (
                          <Badge bg="warning">Pending</Badge>)}
                        {item.status ==="Accepted" && (
                          <Badge bg="primary">Accepted</Badge>)}
                        {item.status ==="Assigned" && (
                          <Badge bg="info">Assigned</Badge>)}
                        {item.status ==="Delivered" && (
                          <Badge bg="success">Delivered</Badge>)}
                        {item.status ==="Rejected" && (
                          <Badge bg="danger">Rejected</Badge>)}
                    </td>

                    <td>{item.status ==="Delivered" && (
                        <Button size="sm" onClick={() =>
                              openReview(item.productid?._id)}>Add Review</Button>
                              )}
                    </td>
                  </tr>
                )
              )
            }
          </tbody>
        </Table>
      </Container>

{/* //review modal */}
      <Modal
        show={show}
        onHide={() =>
          setShow(false)
        }
      >

        <Modal.Header closeButton>

          <Modal.Title>
            Add Review
          </Modal.Title>

        </Modal.Header>




        <Modal.Body>

          <Form.Select
            onChange={(e)=>
              setRating(
                e.target.value
              )
            }
          >

            <option>
              Select Rating
            </option>

            <option value="1">
              ⭐
            </option>

            <option value="2">
              ⭐⭐
            </option>

            <option value="3">
              ⭐⭐⭐
            </option>

            <option value="4">
              ⭐⭐⭐⭐
            </option>

            <option value="5">
              ⭐⭐⭐⭐⭐
            </option>

          </Form.Select>




          <Form.Control
            as="textarea"
            rows={3}
            className="mt-3"
            placeholder="Write review"
            onChange={(e)=>
              setReview(
                e.target.value
              )
            }
          />

        </Modal.Body>




        <Modal.Footer>

          <Button
            variant="secondary"
            onClick={() =>
              setShow(false)
            }
          >
            Close
          </Button>



          <Button
            onClick={submitReview}
          >
            Submit
          </Button>

        </Modal.Footer>

      </Modal>

    </>

  );
}

export default Productdeliverd;