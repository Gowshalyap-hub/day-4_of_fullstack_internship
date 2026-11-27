import { useState } from 'react'
import './App.css'

import Home from './Pages/Home';
import About from './Pages/About';
import Courses from './Pages/Courses';
import Login from './Pages/Login';
import Syllabus from './Pages/Syllabus';

import Nav5 from './Components/Nav5';
import { BrowserRouter,Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Nav5/>
        <Routes>
          
          <Route path = "/" element ={<Home/>}/>
          <Route path = "/About" element ={<About/>}/>
          <Route path = "/Courses" element ={<Courses/>}/>
          <Route path = "/Login" element ={<Login/>}/>
          <Route path = "/Syllabus" element ={<Syllabus/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
