import { Container, Row, Col } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="footer mt-auto py-5 bg-white border-top shadow-sm">
            <Container>
                <Row className="gy-4">
                    <Col md={4} lg={4}>
                        <h4 className="fw-bold text-primary mb-4">Jetpuri Saree</h4>
                        <p className="text-muted mb-4">
                            Discover the finest collection of premium sarees. We bring the rich heritage of Indian textiles straight to your wardrobe.
                        </p>
                        <div className="d-flex flex-column gap-3 text-muted">
                            <div className="d-flex align-items-center">
                                <FaMapMarkerAlt className="text-primary me-3 fs-4 flex-shrink-0" />
                                <span>Station Road, Jetpur, Rajkot, Gujarat 360370, India</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <FaPhoneAlt className="text-primary me-3 fs-4 flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <FaEnvelope className="text-primary me-3 fs-4 flex-shrink-0" />
                                <span>info@jetpurisaree.com</span>
                            </div>
                        </div>
                    </Col>

                    <Col md={4} lg={3} className="px-lg-5">
                        <h5 className="fw-bold mb-4">Quick Links</h5>
                        <ul className="list-unstyled text-muted d-flex flex-column gap-3">
                            <li><a href="#" className="text-decoration-none text-muted custom-link">About Us</a></li>
                            <li><a href="#" className="text-decoration-none text-muted custom-link">Store Locations</a></li>
                            <li><a href="#" className="text-decoration-none text-muted custom-link">Shipping Policy</a></li>
                            <li><a href="#" className="text-decoration-none text-muted custom-link">Returns & Exchanges</a></li>
                            <li><a href="#" className="text-decoration-none text-muted custom-link">Contact Support</a></li>
                        </ul>
                    </Col>

                    <Col md={4} lg={5}>
                        <h5 className="fw-bold mb-4">Find Us On The Map</h5>
                        <div className="rounded-4 overflow-hidden border border-2 shadow-sm" style={{ height: '220px' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118335.54941914902!2d70.53676116127!3d21.751147043831818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3958189c445a49cd%3A0x7dff884f3eb5e52!2sJetpur%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Location Map"
                            ></iframe>
                        </div>
                    </Col>
                </Row>

                <Row className="mt-5 pt-4 border-top">
                    <Col className="text-center text-muted">
                        <p className="mb-0">Jetpuri Saree &copy; {currentYear}. All Rights Reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
