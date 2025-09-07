import React, { useState } from 'react';
import { Navigate, Route, Routes, useNavigate} from 'react-router-dom';
import Home from './pages/home';
import Navbar from './component/navbar/navbar';
import Listings from './pages/Listings';
import Signup from './pages/signup/signup';
import LoginInterface from './pages/login/login';

function App() {
  const navigate=useNavigate();
  return ( <div>
    <Routes>
      <Route path='/' element={<Home/> } /> 
      <Route path='/buy' element={<Listings/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={ <LoginInterface/>}/>
      <Route path='/:name' element={<Navigate to={'/'}/>}/>
    </Routes>
  </div> );
}

export default App;