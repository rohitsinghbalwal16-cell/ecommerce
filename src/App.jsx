import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";

import About from './pages/About';
import Collection from './pages/Collection';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Home2 from './pages/Home2';
import Product from './pages/Product';

function App() {
  return (
 <div className='px-4sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>

  <Navbar/>
 <Routes>

  <Route path='/' element={<Home2/>}/>
  <Route path='/About' element={<About/>}/>
  <Route path='/collection' element={<Collection/>}/>
   <Route path='/product/:productId' element={<Product />} />
  <Route path='/Contact' element={<Contact/>}/>
  <Route path='/product/:productId' element={<Product/>}/>
 
   </Routes>

 </div>
  );
}

export default App                                                                                                                                                                                                                                         