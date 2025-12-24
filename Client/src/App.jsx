import Navbar from './components/Navbar'
import React, { useState } from 'react'
import { useLocation, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBooking from './pages/MyBooking';
import Footer from './components/Footer';
import Layout from './pages/owner/Layout';
import DashBoard from './pages/owner/DashBoard';
import ManageCars from './pages/owner/ManageCars';
import ManageBookings from './pages/owner/ManageBookings';
import AddCar from './pages/owner/AddCar';
import Login from './components/Login';
import SignUp from './components/SignUp';

const App = () => {

  const [showLogin, setshowLogin] = useState(false);
  const isOwnerPath = useLocation().pathname.startsWith('/owner')
  return (
    <>
    {showLogin && <Login setShowLogin = {setshowLogin}/> }
   
     {!isOwnerPath && <Navbar setShowLogin = {setshowLogin}/>}

     <Routes>
      <Route path='/' element = {<Home/>}/>
      <Route path='/car-details/:id' element = {<CarDetails/>}/>
      <Route path='/cars' element = {<Cars/>}/>
      <Route path='/my-bookings' element = {<MyBooking/>}/>
      <Route  path='/signup' element = {<SignUp/>}/>

      <Route path='/owner' element = {<Layout/>}>
      <Route index element = {<DashBoard/>}/>
      <Route path='add-car'   element = {<AddCar/>}/>
      <Route path='manage-cars'   element = {<ManageCars/>}/>
      <Route path='manage-bookings'   element = {<ManageBookings/>}/>
      </Route>
     </Routes>


     {/* {displayed on all except the dashBoard} */}
     {!isOwnerPath && <Footer/>}
    </>
  )
}

export default App