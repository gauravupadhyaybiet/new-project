import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './pages/Signup'
import Welcome from './pages/Welcome'
import Notes from './pages/Notes'
import 'bootstrap/dist/css/bootstrap.min.css';


function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup/>} />
        <Route path='/welcome' element={<Welcome/>} />
        <Route path='/notes' element={<Notes/>} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
