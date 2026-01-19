import React from "react";
import { Container, Row, Col, Button, Card, Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
import VectorIcon from "../assets/img/Vector.png";
import MaskGroup from "../assets/img/Mask-group.png";
import MaskGroup1 from "../assets/img/Mask-group-1.png";
import BuildingIcon from "../assets/img/bulding.svg";
import ArchitectIcon from "../assets/img/architect.svg";
import PartnerIcon from "../assets/img/partner.svg";
import InvestmentImg1 from "../assets/img/investment-opportunities-img-1.png";
import InvestmentImg2 from "../assets/img/investment-opportunities-img-2.png";
import InvestmentImg3 from "../assets/img/investment-opportunities-img-3.png";
import Avatar1 from "../assets/img/Ellipse-1.png";
import Avatar2 from "../assets/img/Ellipse-2.png";
import Avatar3 from "../assets/img/Ellipse-3.png";
import Avatar4 from "../assets/img/Ellipse-4.png";
import Avatar5 from "../assets/img/Ellipse-5.png";
import IntroImg from "../assets/img/image 26.png";
import BrandCarousel from "./BrandCarousel"
import Testimonials from "./Testimonials"

export default function Home() {
    return (
        <>
            <header className="hero-section">
                <Container className="main-div text-white px-4 pt-3">
                    <div className="header-row w-100 h-50 align-content-center">
                        <h1 className="display-3 fw-bold">
                            Building Smarter Real <br /> Estate Solutions
                        </h1>
                        <p className="lead mt-4">
                            We bring decades of expertise in construction, development, and finance to craft
                            <br />
                            innovative, capital-efficient strategies for your real estate projects.
                        </p>
                        <Button as={Link} to="/opportunities" variant="light" className="explore-btn mt-4">
                            Explore Opportunities &nbsp;&nbsp;
                            <img src={VectorIcon} alt="Vector" />
                        </Button>
                    </div>

                    {/* Banner Ratings */}
                    <Row className="g-4 justify-content-center text-center banner_rating">
                        <Col md={2} sm={12} className="custom-border-1">
                            <h5 className="percentage">-4.360%</h5>
                            <p className="small">SOFR</p>
                        </Col>
                        <Col md={2} sm={12} className="custom-border-1">
                            <h5 className="percentage">-4.345%</h5>
                            <p className="small">SOFR 30-Day Avg</p>
                        </Col>
                        <Col md={2} sm={12} className="custom-border-1">
                            <h5 className="percentage">-7.500%</h5>
                            <p className="small">WSJ Prime Rate</p>
                        </Col>
                        <Col md={2} sm={12} className="custom-border-1">
                            <h5 className="percentage">3.920%</h5>
                            <p className="small">Treasury 5-Year</p>
                        </Col>
                        <Col md={2} sm={12}>
                            <h5 className="percentage">4.346%</h5>
                            <p className="small">Treasury 10-Year</p>
                        </Col>
                    </Row>
                </Container>
            </header>
            <section className="rating_wrap">
                <Container>
                    <Row className="g-4 text-center justify-content-center" xs={2} sm={2} lg={5}>
                        <Col className="custom-border-1">
                            <h5 className="percentage">-4.360%</h5>
                            <p className="small">SOFR</p>
                        </Col>

                        <Col className="custom-border-1">
                            <h5 className="percentage">-4.345%</h5>
                            <p className="small">SOFR 30-Day Avg</p>
                        </Col>

                        <Col className="custom-border-1">
                            <h5 className="percentage">-7.500%</h5>
                            <p className="small">WSJ Prime Rate</p>
                        </Col>

                        <Col className="custom-border-1">
                            <h5 className="percentage">3.920%</h5>
                            <p className="small">Treasury 5-Year</p>
                        </Col>

                        <Col>
                            <h5 className="percentage">4.346%</h5>
                            <p className="small">Treasury 10-Year</p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Services Section */}
            <section className="pt_100 services-section">
                <Container>
                    <div className="header_description pb-5">
                        <Row className="g-4">
                            <Col lg={7}>
                                <h2 className="m-0 fw-semibold display-5">
                                    <span className="forward-slash">/</span>Our Comprehensive Real Estate Services
                                </h2>
                            </Col>
                            <Col lg={5} className="btn-col">
                                <Button className="services-btn">
                                    See All Services <img src={VectorIcon} alt="Vector" className="ms-1" />
                                </Button>
                            </Col>
                        </Row>
                    </div>

                    {/* Services Cards */}
                    <Row className="g-4">
                        <Col md={4}>
                            <Card className="service_card">
                                <div className="service_image_box">
                                    <img src={MaskGroup} alt="Service" className="service_image" />
                                </div>
                                <Card.Body className="d-flex flex-column service_card_body">
                                    <div className="icons_box">
                                        <img src={BuildingIcon} alt="Building" className="service_icon" />
                                    </div>
                                    <Card.Title className="fs-4 fw-semibold">
                                        <span className="forward-slash">1/</span> Comprehensive Debt <br /> and Equity Placement <br /> Services
                                    </Card.Title>
                                    <p className="service_description">
                                        We excel in Debt and Equity Placement, providing tailored financing solutions that align with your project's specific
                                    </p>
                                    <Button as={Link} to="/services" className="align-self-end custom_btn">
                                        Explore <img src={VectorIcon} alt="Vector" className="ms-1" />
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="service_card">
                                <div className="service_image_box">
                                    <img src={MaskGroup1} alt="Service" className="service_image" />
                                </div>
                                <Card.Body className="d-flex flex-column service_card_body">
                                    <div className="icons_box">
                                        <img src={ArchitectIcon} alt="Architect" className="service_icon" />
                                    </div>
                                    <Card.Title className="fs-4 fw-semibold">
                                        <span className="forward-slash">2/</span> Comprehensive Debt <br /> and Equity Placement <br /> Services
                                    </Card.Title>
                                    <p className="service_description">
                                        We excel in Debt and Equity Placement, providing tailored financing solutions that align with your project's specific
                                    </p>
                                    <Button as={Link} to="/services" className="align-self-end custom_btn">
                                        Explore <img src={VectorIcon} alt="Vector" className="ms-1" />
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="service_card">
                                <div className="service_image_box">
                                    <img src={MaskGroup} alt="Service" className="service_image" />
                                </div>
                                <Card.Body className="d-flex flex-column service_card_body">
                                    <div className="icons_box">
                                        <img src={PartnerIcon} alt="Partner" className="service_icon" />
                                    </div>
                                    <Card.Title className="fs-4 fw-semibold">
                                        <span className="forward-slash">3/</span> Comprehensive Debt <br /> and Equity Placement <br /> Services
                                    </Card.Title>
                                    <p className="service_description">
                                        We excel in Debt and Equity Placement, providing tailored financing solutions that align with your project's specific
                                    </p>
                                    <Button as={Link} to="/services" className="align-self-end custom_btn">
                                        Explore <img src={VectorIcon} alt="Vector" className="ms-1" />
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Investment Opportunities Section */}
            <section className="pt_100 investment-opportunities">
                <Container>
                    {/* Header */}
                    <Row className="g-4 header-row pb-5">
                        <Col md={6}>
                            <h2 className="display-5">
                                <span className="forward-slash">/</span>Explore Our Featured Investment Opportunities
                            </h2>
                        </Col>
                        <Col md={6}>
                            <p>
                                Discover high-potential real estate investments carefully selected for strong returns,
                                prime locations, and long-term value.
                            </p>
                            <Button className="mt-md-4 mt-2">See All Opportunities</Button>
                        </Col>
                    </Row>

                    {/* Card Rows */}
                    <div className="card-row">
                        {/* Card 1 */}
                        <Row className="g-4 my-2">
                            <Col xl={4} className="left-col mb-xl-0 mb-2">
                                <img src={InvestmentImg1} alt="Opportunity 1" className="img-fluid rounded-4" />
                            </Col>
                            <Col xl={8} className="right-col py-3">
                                <Row className="h-100">
                                    <Col md={6} className="first-col d-flex flex-column justify-content-between">
                                        <h5 className="mt-2 fs-4">Bridge Loan Required</h5>
                                        <div className="mt-auto">
                                            <p>Mixed-Use (Office & Retail)</p>
                                            <h4 className="m-0">$27,800,000</h4>
                                        </div>
                                    </Col>
                                    <Col md={6} className="second-col d-flex flex-column justify-content-between">
                                        <p className="fs-5">
                                            The Sponsor looks to secure $27.8 million in bridge financing. The subject property
                                            is an 84,352-square-foot mixed-use asset comprising office and retail space,
                                            strategically located in a...
                                        </p>
                                        <Button className="btn">
                                            Access Deal File <img src={VectorIcon} alt="Vector" className="ms-1" />
                                        </Button>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>

                        {/* Card 2 */}
                        <Row className="g-4 my-2">
                            <Col xl={4} className="left-col mb-xl-0 mb-2">
                                <img src={InvestmentImg2} alt="Opportunity 2" className="img-fluid rounded-4" />
                            </Col>
                            <Col xl={8} className="right-col py-3">
                                <Row className="h-100">
                                    <Col md={6} className="first-col d-flex flex-column justify-content-between">
                                        <h5 className="mt-2 fs-4">Bridge Loan Required</h5>
                                        <div className="mt-auto">
                                            <p>Mixed-Use (Office & Retail)</p>
                                            <h4 className="m-0">$27,800,000</h4>
                                        </div>
                                    </Col>
                                    <Col md={6} className="second-col d-flex flex-column justify-content-between">
                                        <p className="fs-5">
                                            The Sponsor looks to secure $27.8 million in bridge financing. The subject property
                                            is an 84,352-square-foot mixed-use asset comprising office and retail space,
                                            strategically located in a...
                                        </p>
                                        <Button className="btn">
                                            Access Deal File <img src={VectorIcon} alt="Vector" className="ms-1" />
                                        </Button>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>

                        {/* Card 3 */}
                        <Row className="g-4 mt-2 mb-0">
                            <Col xl={4} className="left-col mb-xl-0 mb-2">
                                <img src={InvestmentImg3} alt="Opportunity 3" className="img-fluid rounded-4" />
                            </Col>
                            <Col xl={8} className="right-col py-3">
                                <Row className="h-100">
                                    <Col md={6} className="first-col d-flex flex-column justify-content-between">
                                        <h5 className="mt-2 fs-4">Bridge Loan Required</h5>
                                        <div className="mt-auto">
                                            <p>Mixed-Use (Office & Retail)</p>
                                            <h4 className="m-0">$27,800,000</h4>
                                        </div>
                                    </Col>
                                    <Col md={6} className="second-col d-flex flex-column justify-content-between">
                                        <p className="fs-5">
                                            The Sponsor looks to secure $27.8 million in bridge financing. The subject property
                                            is an 84,352-square-foot mixed-use asset comprising office and retail space,
                                            strategically located in a...
                                        </p>
                                        <Button className="btn">
                                            Access Deal File <img src={VectorIcon} alt="Vector" className="ms-1" />
                                        </Button>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>

            {/* Client Stats Section */}
            <section className="pt_100 client-stats-section">
                <Container>
                    {/* Header Row */}
                    <Row className="header-row pb-5">
                        <Col lg={6}>
                            <h2 className="display-5">
                                <span className="forward-slash">/</span>Trusted by Over 1,250 Satisfied Clients
                            </h2>
                            <div className="avatars mb-1">
                                <img src={Avatar1} alt="avatar" className="community-avatar m-0" />
                                <img src={Avatar2} alt="avatar" className="community-avatar" />
                                <img src={Avatar3} alt="avatar" className="community-avatar" />
                                <img src={Avatar4} alt="avatar" className="community-avatar" />
                                <img src={Avatar5} alt="avatar" className="community-avatar" />
                            </div>
                        </Col>

                        <Col lg={6}>
                            <p className="mb-5 fs-4">
                                We're proud to be the choice of real estate professionals, investors, and homeowners
                                across the region—delivering consistent value, financing solutions, and expert{" "}
                                <br className="d-lg-block d-none" /> guidance.
                            </p>
                            <Button className="btn-1">See All Opportunities</Button>
                            <Button className="btn-2 ms-2">
                                Access Deal File <img src={VectorIcon} alt="Vector" className="ms-1" />
                            </Button>
                        </Col>
                    </Row>

                    {/* Stats Row */}
                    <Row className="g-4">
                        <Col md={4} lg={4} sm={12}>
                            <div className="custom-col">
                                <h4 className="display-5 fw-semibold">800+</h4>
                                <p className="m-0 description">
                                    Helping clients quickly assess financing options and investment opportunities.
                                </p>
                            </div>
                        </Col>

                        <Col md={4} lg={4} sm={12}>
                            <div className="custom-col">
                                <h4 className="display-5 fw-semibold">3,000+</h4>
                                <p className="m-0 description">
                                    Our extensive network ensures access to tailored financial solutions.
                                </p>
                            </div>
                        </Col>

                        <Col md={4} lg={4} sm={12}>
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

            <Testimonials/>

            <section className="pt_100 text-white anax-intro-section">
                <Container>
                    <div className="anax-intro-section-wrap">
                        <Row className="g-4 align-items-center">
                            {/* Left Content */}
                            <Col md={7}>
                                <h1 className="fw-semibold pb-4">
                                    Unlock Exclusive Investment Opportunities with ANAX
                                </h1>
                                <p>
                                    Gain full access to current deals and stay ahead with future real estate{" "}
                                    <br className="d-md-flex d-none" />
                                    investment opportunities tailored to your goals.
                                </p>
                            </Col>

                            {/* Right Image */}
                            <Col md={5}>
                                <img
                                    src={IntroImg}
                                    alt="Video Placeholder"
                                    className="img-fluid rounded-4"
                                />
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>

            <BrandCarousel/>
        </>
    );
}
