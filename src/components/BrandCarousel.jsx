import "../jquery-config.js"
import React from "react";
import { Container } from "react-bootstrap";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css'; 
import 'owl.carousel/dist/assets/owl.theme.default.css';
import BrandLogo1 from "../assets/img/brand-logo-1.png"
import BrandLogo2 from "../assets/img/brand-logo-2.png"
import BrandLogo3 from "../assets/img/brand-logo-3.png"

const BrandCarousel = () => {
    const options = {
        items: 5,
        loop: true,
        margin: 10,
        autoplay: true,
        // autoplayTimeout: 0,
        autoplaySpeed: 3000,
        smartSpeed: 1000,
        autoplayHoverPause: true,
    };

    return (
        <section className="py-5 my-5 bg-white carousel-section">
            <Container>
                <OwlCarousel className="owl-theme carousel-one owl-carousel" {...options}>
                    <div className="item">
                        <img src={BrandLogo1} className="img-fluid img-1" alt="VascoMed" />
                    </div>
                    <div className="item">
                        <img src={BrandLogo2} className="img-fluid img-2" alt="Charter Communications" />
                    </div>
                    <div className="item">
                        <img src={BrandLogo3} className="img-fluid img-3" alt="Spectrum" />
                    </div>
                    <div className="item">
                        <img src={BrandLogo1} className="img-fluid img-1" alt="VascoMed" />
                    </div>
                    <div className="item">
                        <img src={BrandLogo2} className="img-fluid img-2" alt="Charter Communications" />
                    </div>
                    <div className="item">
                        <img src={BrandLogo3} className="img-fluid img-3" alt="Spectrum" />
                    </div>
                </OwlCarousel>
            </Container>
        </section>
    );
};

export default BrandCarousel;
