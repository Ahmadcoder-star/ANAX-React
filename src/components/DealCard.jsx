import React from "react";
import { Row, Col, Button } from "react-bootstrap";

const DealCard = ({
    title,
    subtitle,
    description,
    position,
    financingType,
    amount,
    ltv,
    propertyType,
    location,
    imageMain,
    imageSecondary,
}) => {
    return (
        <Row className="my-5 g-4">
            {/* Left Column: Deal Info */}
            <Col md={6}>
                <h3 className="heading fw-bold">{title}</h3>
                <h4 className="mb-5 fw-semibold headind-2">{subtitle}</h4>
                <p className="fw-semibold">{description}</p>

                <div className="d-flex align-items-baseline border-top border-color pt-2">
                    <h5 className="heading fw-semibold">Position:</h5>&nbsp;&nbsp;
                    <p className="fw-semibold m-0 text">{position}</p>
                </div>
                <div className="d-flex align-items-baseline border-top border-color pt-2">
                    <h5 className="heading fw-semibold">Financing Type:</h5>&nbsp;&nbsp;
                    <p className="fw-semibold m-0 text">{financingType}</p>
                </div>
                <div className="d-flex align-items-baseline border-top border-color pt-2">
                    <h5 className="heading fw-semibold">Amount Required/Requested:</h5>&nbsp;&nbsp;
                    <p className="fw-semibold m-0 text">{amount}</p>
                </div>
                {ltv && (
                    <div className="d-flex align-items-baseline border-top border-color pt-2">
                        <h5 className="heading fw-semibold">LTV:</h5>&nbsp;&nbsp;
                        <p className="fw-semibold m-0 text">{ltv}</p>
                    </div>
                )}
                {propertyType && (
                    <div className="d-flex align-items-baseline border-top border-color pt-2">
                        <h5 className="heading fw-semibold">Property Type:</h5>&nbsp;&nbsp;
                        <p className="fw-semibold m-0 text">{propertyType}</p>
                    </div>
                )}
                <div className="d-flex align-items-baseline border-top border-bottom border-color pt-2">
                    <h5 className="heading fw-semibold">Location:</h5>&nbsp;&nbsp;
                    <p className="fw-semibold m-0 text">{location}</p>
                </div>

                <Button className="deal-btn fs-5 fw-semibold mt-4">Access Deal File</Button>
            </Col>

            {/* Right Column: Images */}
            <Col md={6}>
                <img src={imageMain} alt="" className="img-fluid" />
            </Col>

            {imageSecondary && (
                <Col xs={6}>
                    <img src={imageSecondary} alt="" className="img-fluid property-image" />
                </Col>
            )}
        </Row>
    );
};

export default DealCard;
