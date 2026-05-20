import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Button, Container, Navbar, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Manageuser() {
    const [manageuser,setmanageuser]=useState([])

    const fetchData= async () => {
    try {
      const result = await axios.get('http://localhost:5000/users/getallusers')
      console.log(result)
    setmanageuser(result.data.data)

    }
    catch (error) {
      console.log(error)
    }
  }


  const deleteuser=async(id)=>{
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) {
    return;
  }
      try {
        const result=await axios.delete(`http://localhost:5000/user/myuserdelete/${id}`)
        console.log(result);
        alert("User deleted successfully ");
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
          <Navbar.Brand href='/admindash'>All Users</Navbar.Brand>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone no.</th>
              <th></th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {manageuser.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.username}</td>
                <td>{user.useremail}</td>
                <td>{user.userph}</td>
                <td>
                  <Link to={`/editusers/${user._id}`}><Button size='sm' variant='primary'>EDIT</Button></Link>
                </td>
                <td><Button size='sm' variant='danger'onClick={()=>deleteuser(user._id)}>DELETE</Button></td>
              </tr>
            ))}
          </tbody>

        </Table>
      </Container>
    </div>
  )
}

export default Manageuser
