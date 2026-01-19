import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import VectorIcon from "../assets/img/Vector.png";
import Image1 from "../assets/img/eric-brody.png";
import Image2 from "../assets/img/marc-dupiton.png";
import Ellipse1 from "../assets/img/Ellipse-1.png"
import Ellipse2 from "../assets/img/Ellipse-2.png"
import Ellipse3 from "../assets/img/Ellipse-3.png"
import Ellipse4 from "../assets/img/Ellipse-4.png"
import Ellipse5 from "../assets/img/Ellipse-5.png"
import BrandCarousel from "./BrandCarousel"
import Testimonials from "./Testimonials"

export default function About() {
  return (
    <>
      <header className="services-hero-section">
        <Container className="style text-white px-4">
          <div className="header-row h-100 d-flex flex-column justify-content-center py-3">
            <h1 className="display-3 fw-bold">
              About ANAX Real Estate <br /> Partners
            </h1>
            <p className="lead mt-4">
              Founded by industry veterans Eric Brody and Marc Dupiton, ANAX blends deep <br />
              development roots with forward-thinking capital advisory. We specialize in bridging the <br />
              gap between borrowers and lenders, offering structured finance solutions for complex, <br />
              mid-market real estate deals.
            </p>
            <a href="#" className="btn explore-btn btn-light mt-4">Access Deal File &nbsp;&nbsp;
              <img src={VectorIcon} alt="Vector" />
            </a>
          </div>
        </Container>
      </header>

      <div className="py-5 team-member-section">
        <Container className="px-5">

          {/* Eric Brody */}
          <Row className="g-4">
            <Col md={3}>
              <img src={Image1} alt="Eric Brody" className="img-fluid" />
            </Col>
            <Col md={9} className="d-flex flex-column justify-content-center ps-5">
              <h3 className="display-5 fw-bold">Eric Brody</h3>
              <p className="fs-5 fw-normal">
                Eric Brody is a seasoned developer and investor with nearly 20 years of experience
                in New York City's mid-market multifamily sector. The son of an architect, he has
                developed around 800 units totaling close to $1 billion in real estate. Recognizing
                the challenges developers face in accessing capital, Eric founded ANAX Real Estate
                Partners to offer creative, structured finance solutions. He also leads ANAX Ventures,
                an early-stage PropTech fund focused on technology that transforms construction and
                development. Eric hosts the Real Tech Talk podcast, where he interviews PropTech
                innovators driving change across the real estate industry.
              </p>
            </Col>
          </Row>

          {/* Marc Dupiton */}
          <Row className="g-4 mt-5">
            <Col md={9} className="d-flex flex-column justify-content-center pe-5">
              <h3 className="display-5 fw-bold">Marc Dupiton</h3>
              <p className="fs-5 fw-normal">
                Marc Dupiton brings over a decade of experience in the construction and development
                of ground-up multifamily projects across New York City. In response to a changing
                lending environment, he co-founded ANAX Real Estate Partners to help bridge the gap
                between lenders and borrowers in complex mid-market transactions. At ANAX, Marc leads
                market cycle analysis and financial strategy, supporting services like debt and equity
                placement, deal structuring, and asset revitalization. He holds a B.A. in Business
                Management from Clark University.
              </p>
            </Col>
            <Col md={3}>
              <img src={Image2} alt="Marc Dupiton" className="img-fluid" />
            </Col>
          </Row>

        </Container>
      </div>

      <section className="pt_100 client-stats-section">
        <Container>

          {/* Header Row */}
          <Row className="header-row pb-5">
            <Col lg={6}>
              <h2 className="display-5">
                <span className="forward-slash">/</span>Trusted by Over 1,250 Satisfied Clients
              </h2>
              <div className="avatars mb-1">
                <img src={Ellipse1} alt="avatar" className="community-avatar m-0" />
                <img src={Ellipse2} alt="avatar" className="community-avatar" />
                <img src={Ellipse3} alt="avatar" className="community-avatar" />
                <img src={Ellipse4} alt="avatar" className="community-avatar" />
                <img src={Ellipse5} alt="avatar" className="community-avatar" />
              </div>
            </Col>

            <Col lg={6}>
              <p className="mb-5 fs-4">
                We're proud to be the choice of real estate professionals, investors, and homeowners
                across the region—delivering consistent value, financing solutions, and expert{" "}
                <br className="d-lg-block d-none" /> guidance.
              </p>
              <Button className="btn-1 me-3">See All Opportunities</Button>
              <Button className="btn-2 d-inline-flex align-items-center">
                Access Deal File <img src={VectorIcon} alt="Vector" className="ms-1" />
              </Button>
            </Col>
          </Row>

          {/* Stats Row */}
          <Row className="g-4">
            <Col md={4} sm={12}>
              <div className="custom-col">
                <h4 className="display-5 fw-semibold">800+</h4>
                <p className="m-0 description">
                  Helping clients quickly assess financing options and investment opportunities.
                </p>
              </div>
            </Col>

            <Col md={4} sm={12}>
              <div className="custom-col">
                <h4 className="display-5 fw-semibold">3,000+</h4>
                <p className="m-0 description">
                  Our extensive network ensures access to tailored financial solutions.
                </p>
              </div>
            </Col>

            <Col md={4} sm={12}>
              <div className="custom-col">
                <h4 className="display-5 fw-semibold">$250M+</h4>
                <p className="m-0 description">
                  Connecting clients with high-value mortgage solutions every month.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <Testimonials />
      <BrandCarousel />
    </>
  );
}
