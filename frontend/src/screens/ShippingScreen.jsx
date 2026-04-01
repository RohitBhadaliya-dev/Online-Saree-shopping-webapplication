import { useState, useContext, useEffect } from 'react';
import { Form, Button, Container, Card, Row, Col } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ShippingScreen = () => {
    const { shippingAddress, saveShippingAddress } = useContext(CartContext);
    const { userInfo } = useContext(AuthContext);

    const navigate = useNavigate();

    const [address, setAddress] = useState(shippingAddress.address || '');
    const [city, setCity] = useState(shippingAddress.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
    const [country, setCountry] = useState(shippingAddress.country || '');

    useEffect(() => {
        if (!userInfo) {
            navigate('/login?redirect=shipping');
        }
    }, [userInfo, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();
        saveShippingAddress({ address, city, postalCode, country });
        navigate('/payment');
    };

    return (
        <Container className="py-5 d-flex justify-content-center">
            <Card className="shadow-lg border-0 rounded-4 w-100" style={{ maxWidth: '600px' }}>
                <Card.Body className="p-5">
                    <h2 className="fw-bold mb-4 text-center">Shipping Details</h2>
                    <Form onSubmit={submitHandler}>
                        <Form.Group className="mb-4" controlId="address">
                            <Form.Label className="fw-semibold text-muted">Street Address</Form.Label>
                            <Form.Control type="text" placeholder="Enter full address" value={address} required onChange={(e) => setAddress(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                        </Form.Group>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-4" controlId="city">
                                    <Form.Label className="fw-semibold text-muted">City</Form.Label>
                                    <Form.Control type="text" placeholder="Enter city" value={city} required onChange={(e) => setCity(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-4" controlId="postalCode">
                                    <Form.Label className="fw-semibold text-muted">Postal Code</Form.Label>
                                    <Form.Control type="text" placeholder="Postal Code" value={postalCode} required onChange={(e) => setPostalCode(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-4" controlId="country">
                            <Form.Label className="fw-semibold text-muted">Country</Form.Label>
                            <Form.Control type="text" placeholder="Enter country" value={country} required onChange={(e) => setCountry(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                        </Form.Group>

                        <Button type="submit" variant="primary" className="w-100 rounded-pill py-3 fw-bold shadow-sm" style={{ background: 'var(--primary)' }}>
                            Proceed to Payment
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ShippingScreen;
