import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Container, Navbar, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Manageshop() {
    const [manageshop,setmanageshop]=useState([])
    
      const fetchData= async () => {
      
        try {
          const result = await axios.get('http://localhost:5000/shop/getallshop')
          console.log(result)
        setmanageshop(result.data.data)
    
        }
        catch (error) {
          console.log(error)
        }
      }
    
    const deleteshop=async(id)=>{
      const confirmDelete = window.confirm("Are you sure you want to delete this shop?");
      if (!confirmDelete) {
      return;
      }
      alert('delete')
    try {
      console.log(id,'iidd');
  
      const result=await axios.delete(`http://localhost:5000/shop/myshopdelete/${id}`)
      console.log(result);
      
      fetchData()
    } catch (error) {
      console.log(error);
      
    }
  }


      useEffect(()=>{
        fetchData()
      },[])
  return (
    <div>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand href='/admindash'>All Shoper's</Navbar.Brand>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Shopname</th>
              <th>Shoptype</th>
              <th>PhoneNo.</th>
              <th></th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {manageshop.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.owner}</td>
                <td>{user.email}</td>
                <td>{user.shopname}</td>
                <td>{user.shoptype}</td>
                <td>{user.phoneno}</td>
                <td>
                  <Link to={`/editshop/${user._id}`}>
                  <Button size='sm' variant='primary'>EDIT</Button></Link>
                </td>
                <td>
                  <Button size='sm' variant='danger' onClick={()=>deleteshop(user._id)}>DELETE</Button>
                </td>
              </tr>
            ))}
          </tbody>

        </Table>
      </Container>
    </div>
  )
}

export default Manageshop
