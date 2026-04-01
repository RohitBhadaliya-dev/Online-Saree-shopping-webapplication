import { useState, useContext, useEffect } from 'react';
import { Form, Button, Col, Container, Card } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const PaymentScreen = () => {
    const { shippingAddress, savePaymentMethod } = useContext(CartContext);
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!userInfo) {
            navigate('/login?redirect=payment');
        }
    }, [userInfo, navigate]);

    const [paymentMethod, setPaymentMethod] = useState('Credit Card / UPI');

    const submitHandler = (e) => {
        e.preventDefault();
        savePaymentMethod(paymentMethod);
        navigate('/placeorder');
    };

    return (
        <Container className="py-5 d-flex justify-content-center">
            <Card className="shadow-lg border-0 rounded-4 w-100" style={{ maxWidth: '600px' }}>
                <Card.Body className="p-5">
                    <h2 className="fw-bold mb-4 text-center">Payment Method</h2>
                    <Form onSubmit={submitHandler}>
                        <Form.Group className="mb-4">
                            <Form.Label as="legend" className="fw-semibold text-muted mb-3">Select a preferred payment method</Form.Label>
                            <Col className="d-flex flex-column gap-3 mt-2">
                                <Card className="border p-3 rounded-3 shadow-sm" style={{ cursor: 'pointer', borderColor: paymentMethod === 'Credit Card / UPI' ? 'var(--primary)' : '#dee2e6' }}>
                                    <Form.Check
                                        type="radio"
                                        label={<span className="fw-semibold">Credit Card / Debit Card / UPI</span>}
                                        id="Online"
                                        name="paymentMethod"
                                        value="Credit Card / UPI"
                                        checked={paymentMethod === 'Credit Card / UPI'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="custom-radio"
                                    />
                                </Card>
                                <Card className="border p-3 rounded-3 shadow-sm" style={{ cursor: 'pointer', borderColor: paymentMethod === 'PayPal' ? 'var(--primary)' : '#dee2e6' }}>
                                    <Form.Check
                                        type="radio"
                                        label={<span className="fw-semibold">PayPal</span>}
                                        id="PayPal"
                                        name="paymentMethod"
                                        value="PayPal"
                                        checked={paymentMethod === 'PayPal'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="custom-radio"
                                    />
                                </Card>
                                <Card className="border p-3 rounded-3 shadow-sm" style={{ cursor: 'pointer', borderColor: paymentMethod === 'Cash On Delivery' ? 'var(--primary)' : '#dee2e6' }}>
                                    <Form.Check
                                        type="radio"
                                        label={<span className="fw-semibold">Cash on Delivery (COD)</span>}
                                        id="COD"
                                        name="paymentMethod"
                                        value="Cash On Delivery"
                                        checked={paymentMethod === 'Cash On Delivery'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="custom-radio"
                                    />
                                </Card>
                            </Col>
                        </Form.Group>
                        <Button type="submit" variant="primary" className="w-100 rounded-pill py-3 fw-bold mt-3 shadow-sm" style={{ background: 'var(--primary)' }}>
                            Review Order
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default PaymentScreen;
