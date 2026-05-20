import axios from "axios";
import React, {useEffect,useState} from "react";
import {Container,Table,Button, Navbar, Nav} from "react-bootstrap";

function Assignorders() {

  const [orders, setOrders] = useState([]);

  const fetchOrders =
    async () => {

      try {
        const id = localStorage.getItem( "delivaryid");
          // console.log(id,'ididid');
          
        const result =
          await axios.get(`http://localhost:5000/booking/deliveryorders/${id}`);
        //   console.log(result,'getassign');
          
        setOrders(result.data.data);

      } catch (error) {

        console.log(error);

      }
    };



  const markDelivered =
    async (bookingid) => {

      try {
        await axios.put(
          `http://localhost:5000/booking/delivered/${bookingid}`);
        fetchOrders();
            // console.log(markDelivered,'markkk');
            
      } catch (error) {
        console.log(error);

      }
    };

  useEffect(() => {
    fetchOrders();
  }, []);
  return (
    <>
    <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Delivery Oders</Navbar.Brand>
          <Nav>
            <Nav.Link  href='/delivarydash'>Home</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

    <Container className="mt-4">
      
      {/* <h2 className="mb-4">Delivery Orders</h2> */}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>No</th>
            <th>Product</th>
            {/* <th>UserName</th> */}
            <th>User PH</th>
            <th>User address</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          { orders.map(( item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td>{item.productid?.productname}</td>
              {/* <td>{item.userid?.username}</td> */}
              <td>{item.phone}</td>
              <td>{item.address}</td>
              <td>{item.qty}</td>
              <td> ₹{item.totalprice}</td>
              <td>{item.status}</td>
              <td>{item.status!=="Delivered" && (
                  <Button onClick={() => markDelivered(item._id)}>Delivered</Button>)}
              </td>
            </tr>
            )
        )
        }
        </tbody>

      </Table>

    </Container>
    </>
  );
}

export default Assignorders;