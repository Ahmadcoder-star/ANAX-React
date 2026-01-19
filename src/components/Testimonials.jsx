import "../jquery-config.js"
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import TestimonialImg from "../assets/img/testimonial.png"

const TestimonialsSection = () => {
    const options = {
        stagePadding: 150,
        items: 1,
        loop: true,
        margin: 50,
        autoplay: false,              // Enable autoplay
        autoplayTimeout: 4000,       // 4 seconds delay (slower)
        smartSpeed: 1000,            // Transition speed (1s)
        autoplayHoverPause: true,
        slideTransition: 'linear',

        // Responsive settings
        responsive: {
            0: {
                items: 1,
                stagePadding: 30
            },
            576: {
                items: 1,
                stagePadding: 60
            },
            768: {
                items: 1,
                stagePadding: 100
            },
            1200: {
                items: 1,
                stagePadding: 150
            }
        }
    };

    return (
        <section className="pt_100 testimonials-section">
            <Container>
                {/* Section Heading */}
                <Col md={6} className="pb-5">
                    <h1 className="fw-semibold">
                        <span className="forward-slash">/</span>Trusted by Investors, Developers & Homeowners
                    </h1>
                </Col>

                {/* Owl Carousel */}
                <OwlCarousel className="carousel-two owl-theme" {...options}>
                    {/* Testimonial 1 */}
                    <div className="item">
                        <Row className="g-4 align-items-stretch">
                            <Col md={4} className="d-flex">
                                <div className="carousel_image_box">
                                    <img
                                        src={TestimonialImg}
                                        className="img-fluid rounded-4"
                                        alt="testimonial"
                                    />
                                </div>
                            </Col>
                            <Col md={8} className="d-flex">
                                <div className="testimonial-content p-4 d-flex flex-column">
                                    <p className="description">
                                        "From our first consultation to the final paperwork, the team was incredibly
                                        supportive and knowledgeable. They not only helped us find the right property
                                        but also guided us with valuable insights that made our investment truly
                                        worthwhile. We felt confident and informed every step of the way."
                                    </p>
                                    <div className="name-rate mt-auto align-content-end">
                                        <h6 className="fs-4 mb-0 fw-bold">Ahmed Raza</h6>
                                        <div className="d-flex">
                                            <i className="bi bi-star-fill stars"></i>
                                            <i className="bi bi-star-fill stars"></i>
                                            <i className="bi bi-star-fill stars"></i>
                                            <i className="bi bi-star-fill stars"></i>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>

                    {/* Testimonial 2 */}
                    <div className="item">
                        <Row className="g-4 align-items-stretch">
                            <Col md={4} className="d-flex">
                                <div className="carousel_image_box">
                                    <img
                                        src={TestimonialImg}
                                        className="img-fluid rounded-4"
                                        alt="testimonial"
                                    />
                                </div>
                            </Col>
                            <Col md={8} className="d-flex">
                                <div className="testimonial-content p-4 d-flex flex-column">
                                    <p className="description">
                                        "From our first consultation to the final paperwork, the team was incredibly
                                        supportive and knowledgeable. They not only helped us find the right property
                                        but also guided us with valuable insights that made our investment truly
                                        worthwhile. We felt confident and informed every step of the way."
                                    </p>
                                    <div className="name-rate mt-auto align-content-end">
                                        <h6 className="fs-4 mb-0 fw-bold">Ahmed Raza</h6>
                                        <div className="d-flex">
                                            <i className="bi bi-star-fill stars"></i>
                                            <i className="bi bi-star-fill stars"></i>
                                            <i className="bi bi-star-fill stars"></i>
                                            <i className="bi bi-star-fill stars"></i>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </OwlCarousel>
            </Container>
        </section>
    );
};

export default TestimonialsSection;
