import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar, Nav, Container, NavDropdown, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Home from './components/Home';
import About from './components/About';
import Opportunities from './components/Opportunities'
import Services from "./components/Services"
import Logo from './assets/img/ANAX-logo.png'
import Footer from "./components/Footer"
import './App.css';

function App() {
  return (
    <Router>
      <div className="custom_navbar">
        <Navbar expand="lg" className="py-3">
          <Container className="custom-gap">
            <Navbar.Brand as={Link} to="/">
              <img src={Logo} alt="Logo" className="img-fluid" />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarNav" className="custom_nav_toggle" />
            <Navbar.Collapse id="navbarNav" className="ps-5 custom_nav_collapes">
              <Nav className="me-auto custom_navbar_nav">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/services">Services</Nav.Link>
                <Nav.Link as={Link} to="/opportunities">Opportunities</Nav.Link>
                <Nav.Link as={Link} to="/about">About Us</Nav.Link>
              </Nav>
              <div className="buttons d-flex align-items-center">
                <NavDropdown title="Resources" id="resources-dropdown" className="btn btn-1">
                  <NavDropdown.Item href="#">Action</NavDropdown.Item>
                  <NavDropdown.Item href="#">Another action</NavDropdown.Item>
                  <NavDropdown.Item href="#">Something else here</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="#">Separated link</NavDropdown.Item>
                </NavDropdown>
                <Button className="btn-2 ms-2">Contact Us</Button>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/Opportunities" element={<Opportunities />} />
        <Route path="/about" element={<About />} />
      </Routes>

      < Footer />
    </Router>
  );
}

export default App;
