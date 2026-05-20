import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Router, Routes } from 'react-router-dom';
import Navbarr from './compoents/Navbarr'
import Login from './compoents/Login'
import Registration from './compoents/Registration';
import Shopdashboard from './compoents/Shop/Shopdashboard';
import Admindashboard from './compoents/Admin/Admindashboard';
import Userdashboard from './compoents/User/Userdashbord';
import Deliverydashboard from './compoents/Delivary/Deliverydashboard';
import Useregstr from './compoents/User/Useregstr';
import Productadd from './compoents/Shop/Productadd';
import Manageuser from './compoents/Admin/Manageuser';
import Manageshop from './compoents/Admin/Manageshop';
import Editshop from './compoents/Admin/Editshop';
import Editusers from './compoents/Admin/Editusers';
import Productview from './compoents/Shop/Productview';
import Editview from './compoents/Shop/Editview';
import Allproducts from './compoents/User/Allproducts';
import Order from './compoents/User/Order';
import Statusproduct from './compoents/Shop/Statusproduct';
import Delivaryreg from './compoents/Delivary/Delivaryreg';
import Viewboy from './compoents/Delivary/Viewboy';
import Assignorders from './compoents/Delivary/Assignorders';
import Productdeliverd from './compoents/User/Productdelived';



function App() {
  return (
    <>
     <Routes>
      <Route path='/' element={<Navbarr/>}></Route>
      <Route path='/log' element={<Login/>}></Route>
      <Route path='/shopreg' element={<Registration/>}></Route>
      <Route path='/usereg' element={<Useregstr/>}></Route>
      <Route path='/shopdash' element={<Shopdashboard/>}></Route>
      <Route path='/userdash' element={<Userdashboard/>}></Route>
      <Route path='/admindash' element={<Admindashboard/>}></Route>
      <Route path='/manageuser' element={<Manageuser/>}></Route>
      <Route path='/manageshop' element={<Manageshop/>}></Route>
      <Route path='/editshop/:id' element={<Editshop/>}></Route>
      <Route path='/editusers/:id' element={<Editusers/>}></Route>
      <Route path='/addprdct' element={<Productadd/>}></Route>
      <Route path='/productview' element={<Productview/>}></Route>
      <Route path='/viewedit/:id' element={<Editview/>}></Route>
      <Route path='/allproduct' element={<Allproducts/>}></Route>
      <Route path='/order/:id' element={<Order/>}></Route>
      <Route path='/statusprdct' element={<Statusproduct/>}></Route>
      <Route path='/delivarydash' element={<Deliverydashboard/>}></Route>
      <Route path='/delivaryreg' element={<Delivaryreg/>}></Route>
      <Route path='/viewdelivary' element={<Viewboy/>}></Route>
      <Route path='/assignorders' element={<Assignorders/>}></Route>
      <Route path='/productdeliverd' element={<Productdeliverd/>}></Route>
     </Routes>

     {/* <Shopdashboard/> */}
     {/* <Admindashboard/> */}
     {/* <Userdashboard/> */}
     {/* <Deliverydashboard/> */}
     {/* <Uselogin/> */}
     {/* <Productadd/> */}
    </>
  )
}

export default App
