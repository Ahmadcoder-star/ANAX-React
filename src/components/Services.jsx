import React from "react";
import { Container, Row, Col, Button, Card} from "react-bootstrap";
// import "../App.css"
import VectorIcon from "../assets/img/Vector.png";
import MaskGroup from "../assets/img/Mask-group.png";
import MaskGroup1 from "../assets/img/Mask-group-1.png";
import BuildingIcon from "../assets/img/bulding.svg";
import ArchitectIcon from "../assets/img/architect.svg";
import PartnerIcon from "../assets/img/partner.svg";
import Financingimg1 from "../assets/img/financing-img-1.png";
import BrandCarousel from "./BrandCarousel"
import Testimonials from "./Testimonials"


export default function Services() {
  return (
    <>
      <header className="services-hero-section">
        <Container className="style text-white px-4">
          <div className="header-row h-100 d-flex flex-column justify-content-center py-3">
            <h1 className="display-3 fw-bold"> Building Smarter Real <br /> Estate Solutions </h1>
            <p className="lead mt-4"> We bring decades of expertise in construction, development, and finance to craft <br /> innovative, capital-efficient strategies for your real estate projects. </p>
            <a href="#" className="btn explore-btn btn-light mt-4">Explore Opportunities &nbsp;&nbsp;
              <img src={VectorIcon} alt="Vector" />
            </a>
          </div>
        </Container>
      </header>

      <section className="pt_100 services-section">
        <Container>
          {/* Header Row */}
          <div className="header_description pb-5">
            <Row className="g-4">
              <Col lg={7}>
                <h2 className="m-0 fw-semibold display-5">
                  <span className="forward-slash">/</span>Our Comprehensive Real Estate Services
                </h2>
              </Col>
              <Col lg={5} className="btn-col">
                <Button className="services-btn">
                  See All Services
                  <img src={VectorIcon} alt="Vector" className="ms-1" />
                </Button>
              </Col>
            </Row>
          </div>

          {/* Services Cards */}
          <Row className="g-4">
            <Col md={4}>
              <Card className="service_card">
                <div className="service_image_box">
                  <img src={MaskGroup} className="service_image" alt="..." />
                </div>
                <Card.Body className="d-flex flex-column service_card_body">
                  <div className="icons_box">
                    <img src={BuildingIcon} alt="" className="service_icon" />
                  </div>
                  <Card.Title className="fs-4 fw-semibold">
                    <span className="forward-slash">1/</span> Comprehensive Debt <br />
                    and Equity Placement <br /> Services
                  </Card.Title>
                  <Card.Text className="service_description">
                    We excel in Debt and Equity Placement, providing tailored financing solutions that align with your project's specific
                  </Card.Text>
                  <Button href="#" className="align-self-end custom_btn">
                    Explore <img src={VectorIcon} alt="Vector" className="ms-1" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="service_card">
                <div className="service_image_box">
                  <img src={MaskGroup1} className="service_image" alt="..." />
                </div>
                <Card.Body className="d-flex flex-column service_card_body">
                  <div className="icons_box">
                    <img src={ArchitectIcon} alt="" className="service_icon" />
                  </div>
                  <Card.Title className="fs-4 fw-semibold">
                    <span className="forward-slash">2/</span> Comprehensive Debt <br />
                    and Equity Placement <br /> Services
                  </Card.Title>
                  <Card.Text className="service_description">
                    We excel in Debt and Equity Placement, providing tailored financing solutions that align with your project's specific
                  </Card.Text>
                  <Button href="#" className="align-self-end custom_btn">
                    Explore <img src={VectorIcon} alt="Vector" className="ms-1" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="service_card">
                <div className="service_image_box">
                  <img src={MaskGroup} className="service_image" alt="..." />
                </div>
                <Card.Body className="d-flex flex-column service_card_body">
                  <div className="icons_box">
                    <img src={PartnerIcon} alt="" className="service_icon" />
                  </div>
                  <Card.Title className="fs-4 fw-semibold">
                    <span className="forward-slash">3/</span> Comprehensive Debt <br />
                    and Equity Placement <br /> Services
                  </Card.Title>
                  <Card.Text className="service_description">
                    We excel in Debt and Equity Placement, providing tailored financing solutions that align with your project's specific
                  </Card.Text>
                  <Button href="#" className="align-self-end custom_btn">
                    Explore <img src={VectorIcon} alt="Vector" className="ms-1" />
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <div className="pt_100 financing-solutions-section">
        <Container>
          <div className="financing_solutions_wrap">
            <Row className="g-4">
              {/* Left Column */}
              <Col md={4} className="text-white">
                <h2 className="m-0 mb-4 display-5 fw-bold">
                  <span className="forward-slash">/</span>Financing Solutions
                </h2>
                <p>
                  Discover high-potential real estate investments carefully selected for strong returns, prime locations,
                  and long-term value.
                </p>
                <ul className="list-unstyled fw-semibold ps-2">
                  <li>1/Property Types</li>
                  <li>2/Loan Types</li>
                  <li>3/Equity Types</li>
                </ul>
              </Col>

              {/* Right Column */}
              <Col md={8} className="bg-light rounded-4 py-3">
                <Row className="g-4">
                  <Col md={4}>
                    <img src={Financingimg1} alt="" className="img-fluid" />
                    <ul className="fw-semibold fs-4 mb-0 py-3">
                      <li>Assemblage</li>
                      <li>Healthcare</li>
                      <li>Hospitality</li>
                      <li>Industrial</li>
                    </ul>
                  </Col>

                  <Col md={4}>
                    <ul className="fw-semibold fs-4 mb-0 py-3">
                      <li>Land</li>
                      <li>Mixed-Use</li>
                      <li>Multi-Family</li>
                      <li>Office</li>
                    </ul>
                    <img src={Financingimg1} alt="" className="img-fluid" />
                  </Col>

                  <Col md={4}>
                    <img src={Financingimg1} alt="" className="img-fluid" />
                    <ul className="fw-semibold fs-4 mb-0 py-3">
                      <li>Portfolio</li>
                      <li>Retail</li>
                      <li>Single-Family</li>
                      <li>Special-Use</li>
                    </ul>
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Container>
      </div>

      <Testimonials />
      <BrandCarousel />
    </>
  )
}
