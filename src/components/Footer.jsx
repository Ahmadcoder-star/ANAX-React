import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Button} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Logo from "../assets/img/logo.png";

function Footer() {
    return (
        <footer className="footer-section">
            <Container>
                <div className="footer_section_wrap">
                    {/* Top Footer */}
                    <Row className="px-4 py-5 g-4">
                        {/* Logo + Social */}
                        <Col md={3}>
                            <Link to="/" className="navbar-brand">
                                <img src={Logo} alt="Logo" className="img-fluid" />
                            </Link>
                            <div className="mt-md-5 mb-3">
                                <p className="mb-2">
                                    <i className="fa-brands fa-instagram"></i> Instagram
                                </p>
                                <p>
                                    <i className="fa-brands fa-linkedin-in"></i> LinkedIn
                                </p>
                            </div>
                        </Col>

                        {/* Navigation Links */}
                        <Col md={3}>
                            <ul className="list-unstyled">
                                <li>
                                    <Link to="/">Home</Link>
                                </li>
                                <li>
                                    <Link to="/opportunities">Opportunities</Link>
                                </li>
                                <li>
                                    <Link to="/about">About Us</Link>
                                </li>
                                <li>
                                    <Link to="/news">News & Insights</Link>
                                </li>
                            </ul>
                        </Col>

                        {/* Secondary Links */}
                        <Col md={3}>
                            <ul className="list-unstyled">
                                <li>
                                    <Link to="/property">Property Type</Link>
                                </li>
                                <li>
                                    <Link to="/loan">Loan Type</Link>
                                </li>
                                <li>
                                    <Link to="/equity">Equity</Link>
                                </li>
                            </ul>
                        </Col>

                        {/* Buttons */}
                        <Col md={3} className="d-flex flex-column">
                            <Button className="mb-3">Contact Us</Button>
                            <Button>Get Capital</Button>
                        </Col>
                    </Row>

                    {/* Copyright */}
                    <Row className="copyright-row">
                        <Col xs={12} className="text-center">
                            <p>&copy; 2024 ANAX Real Estate Partners</p>
                        </Col>
                    </Row>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;