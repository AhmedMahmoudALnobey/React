import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function HeroImage() {
    return (
        <header className="hero-header">
            <div
                className="hero-background d-flex align-items-center justify-content-center"
                style={{
                    backgroundImage: "url('https://mdbootstrap.com/img/new/slides/041.webp')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '100vh',
                    width: '100vw',
                    position: 'relative',
                }}
            >
                {/* Overlay */}
                <div className="overlay"></div>

                {/* Content */}
                <Container className="text-white text-center z-2">
                    <Row>
                        <Col md={6} className="offset-md-3">
                            <h1 className="display-4 mb-3">Heading</h1>
                            <h4 className="mb-4">Subheading</h4>
                            <a href="#!" className="btn btn-outline-light btn-lg">
                                Call to action
                            </a>
                        </Col>
                    </Row>
                </Container>
            </div>
        </header>
    );
}