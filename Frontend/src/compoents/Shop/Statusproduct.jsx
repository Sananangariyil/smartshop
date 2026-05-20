import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {Container,Table,Button} from 'react-bootstrap';

function Statusproduct() {

  const [orders, setOrders] = useState([]);
  const [delivery, setdelvary] = useState([])

  const fetchdata = async () => {

    try {
      const id = localStorage.getItem("shopid");
      // console.log(id,'idddlog');
      const res = await axios.get(`http://localhost:5000/booking/all/${id}`);
      // console.log(res,"resulttt");
      setOrders(res.data.data || []);

    } catch (error) {
      console.log(error);
    }

    //get delivery data
    try {
      const id = localStorage.getItem("shopid")
      console.log(id,'logg');
      
      const result=await axios.get(`http://localhost:5000/booking/alldelivary/${id}`);
      console.log(result.data.data,'resdel');
      setdelvary(result.data.data || [])
      
    } catch (error) {
      console.log(error);
      
    }

  };


  const updateStatus = async (bookingid,status) => {
    try {
      const res =await axios.put(`http://localhost:5000/booking/status/${bookingid}`, { status });
      fetchdata();
     console.log(res,'upppppp');

    } catch (error) {
       console.log(error);
    }

  };


const assignDelivery = async (bookingid,
    deliveryid
) => {
console.log(
    bookingid,
    deliveryid

);

    try {

        // console.log(bookingid,deliveryid);

        await axios.put(
            `http://localhost:5000/booking/assign/${bookingid}`,
            {
                delivaryboy: deliveryid
            }
        );

        fetchdata();

    } catch (error) {

        console.log(error);

    }
};

  useEffect(() => {
    fetchdata();
  }, []);


  return (

    <Container className="mt-5">
      <h2 className="mb-4">Shop Orders</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>No</th>
            <th>Product image</th>
            <th>Product name</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th> 
            <th>Delivary</th>
          </tr>
        </thead>

        <tbody>{orders.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>

                <td>
                  <img src={`http://localhost:5000/uploads/${item.productid.productimg}`}
                  width='80' height='80'/>
                </td>

                <td>{item.productid?.productname}</td>

                <td>{item.qty}</td>

                <td>₹ {item.totalprice}</td>

                <td>{item.phone}</td>
                  
                <td>{item.status}</td>
                  
                {/* <td>{item.status === "Pending" && (
                      <>
                        <Button size="sm" className="me-2" onClick={() =>
                            updateStatus(item._id,"Accepted")}> Accept</Button>

                        <Button variant="danger" size="sm" onClick={() =>
                            updateStatus(item._id,"Rejected")}>Reject</Button>                     
                      </>
                    )
                  }
                </td> */}

                <td>

  {item.status === "Pending" && (

    <div className="d-flex">

      <Button
        size="sm"
        className="me-2"
        onClick={() => updateStatus(item._id, "Accepted")}
      >
        Accept
      </Button>

      <Button
        variant="danger"
        size="sm"
        onClick={() => updateStatus(item._id, "Rejected")}
      >
        Reject
      </Button>

    </div>

  )}

  {item.status === "Accepted" && (

    <Button variant="success" size="sm">
      Accepted
    </Button>

  )}

  {item.status === "Rejected" && (

    <Button variant="danger" size="sm">
      Rejected
    </Button>

  )}

</td>

                  {/* <td>{item.assign}</td> */}
                <td>
                  <select 
                  //  value={item.delivaryboy || ""}
                  //  disabled={item._id}
                  
                    onChange={(e) =>
                    assignDelivery( item._id,e.target.value)}>
                    <option> Select</option>
                  
                    {delivery.map((boy) => (
                      
                        <option key={boy._id} value={boy._id} >
                          {boy.name}
                        </option>
                      ))
                    }
                  </select> 
                </td>

              </tr>
            ))
            

          }

        </tbody>
      </Table>
    </Container>

  );

}

export default Statusproduct;