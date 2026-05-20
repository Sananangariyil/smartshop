import axios from "axios";
import React, {useEffect,useState} from "react";
import { Container, Nav, Navbar, Table } from "react-bootstrap";

function Viewboy() {

  const [delivery,setDelivery] = useState([]);

  const fetchdata = async () => {

      const id =localStorage.getItem("shopid");
        console.log(id,'shoplogid');
        
      const result =await axios.get( `http://localhost:5000/delivery/shop/${id}`);
        console.log(result,'dataaa');
        
      setDelivery(result.data);
    };


  useEffect(() => {
    fetchdata();
  }, []);


  return (
    <div>
     <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand>
            Smart Shop
          </Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Collapse>

            <Nav className="ms-auto">

              <Nav.Link href="shopdash">Home</Nav.Link>
{/* 
              <Nav.Link>Delivery</Nav.Link>
              <Nav.Link>Logout</Nav.Link> */}

            </Nav>

          </Navbar.Collapse>
        </Container>

      </Navbar>

      <Container className="mt-4">

        <h2 className="mb-4 text-center">
          Delivery Boys List
        </h2>

        <Table
          striped
          bordered
          hover
          responsive
          className="text-center"
        >

          <thead className="table-dark">

            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone No.</th>
              <th>Vehicle No.</th>
            </tr>

          </thead>


          <tbody>

            {
              delivery.length > 0 ? (

                delivery.map(
                  (a, index) => (

                    <tr key={a._id}>

                      <td>
                        {index + 1}
                      </td>

                      <td>
                        {a.name}
                      </td>

                      <td>
                        {a.email}
                      </td>

                      <td>
                        {a.phone}
                      </td>

                      <td>
                        {a.vehicle}
                      </td>

                    </tr>
                  )
                )

              ) : (

                <tr>

                  <td colSpan={5}>
                    No delivery boys found
                  </td>

                </tr>

              )
            }

          </tbody>

        </Table>

      </Container>
    </div>
  );
}

export default Viewboy;