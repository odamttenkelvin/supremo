import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './journey/components/header/header'
import Footer from './journey/components/footer/footer'
import Login from './journey/pages/login/login'


function App() {

  return (
        <Router>
          <Routes>
            <Route path="/homepage" element={<Header />} />
            <Route path="/signin" element={<Login />} />
            <Route path="/forgot-username" element={<Footer />} />
          </Routes>
        </Router>
  )
}

export default App
