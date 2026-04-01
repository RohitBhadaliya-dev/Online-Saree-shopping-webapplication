import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Row, Col, ListGroup, Image, Card, Container, Form, InputGroup } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

import axios from 'axios';

const PlaceOrderScreen = () => {
    const { cartItems, shippingAddress, paymentMethod, clearCart } = useContext(CartContext);
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    const [promoCode, setPromoCode] = useState('');
    const [discount, setDiscount] = useState(0);

    useEffect(() => {
        if (!userInfo) navigate('/login');
        if (!shippingAddress.address) navigate('/shipping');
        if (!paymentMethod) navigate('/payment');
    }, [userInfo, shippingAddress, paymentMethod, navigate]);

    // Calculate prices
    const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 5000 ? 0 : 150;
    const taxPrice = Number((0.05 * itemsPrice).toFixed(2));
    const totalPrice = (Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice) - discount).toFixed(2);

    const applyPromo = () => {
        if (promoCode.toLowerCase() === 'jetpuri20') {
            const calculatedDiscount = itemsPrice * 0.20; // 20% discount
            setDiscount(calculatedDiscount);
            alert(`Promo applied! You saved ₹${calculatedDiscount.toFixed(2)}.`);
        } else {
            alert('Invalid promo code');
            setDiscount(0);
        }
    };

    const placeOrderHandler = async () => {
        try {
            const { data } = await axios.post('http://localhost:5000/api/orders', {
                userEmail: userInfo.email,
                orderItems: cartItems.map((item) => ({ ...item, product: item._id })),
                shippingAddress,
                paymentMethod,
                itemsPrice,
                taxPrice,
                shippingPrice,
                totalPrice,
            });
            clearCart();
            navigate(`/order/${data._id}`);
        } catch (error) {
            alert('Failed to place the order. Please try again.');
        }
    };

    return (
        <Container className="py-5">
            <Row className="gy-4">
                <Col md={8}>
                    <ListGroup variant="flush" className="gap-4">
                        <ListGroup.Item className="border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h4 className="fw-bold mb-3">Shipping Overview</h4>
                            <p className="mb-0 text-muted">
                                <strong>Address:</strong> {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}
                            </p>
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h4 className="fw-bold mb-3">Payment Method</h4>
                            <p className="mb-0 text-muted">
                                <strong>Selected: </strong> {paymentMethod}
                            </p>
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h4 className="fw-bold mb-4">Order Items</h4>
                            {cartItems.length === 0 ? <p>Your cart is empty</p> : (
                                <ListGroup variant="flush">
                                    {cartItems.map((item, index) => (
                                        <ListGroup.Item key={index} className="px-0 py-3 border-bottom bg-transparent">
                                            <Row className="align-items-center">
                                                <Col md={2}>
                                                    <Image src={item.image} alt={item.name} fluid rounded className="w-100" style={{ objectFit: 'cover', height: '60px' }} />
                                                </Col>
                                                <Col>
                                                    <Link to={`/saree/${item._id}`} className="text-decoration-none fw-bold text-dark">{item.name}</Link>
                                                </Col>
                                                <Col md={4} className="text-end text-muted fw-semibold">
                                                    {item.qty} x ₹{item.price} = <span className="text-primary fw-bold">₹{(item.qty * item.price).toFixed(2)}</span>
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>

                <Col md={4}>
                    <Card className="border-0 shadow-sm rounded-4">
                        <Card.Body className="p-4">
                            <h4 className="fw-bold mb-4">Order Summary</h4>
                            <ListGroup variant="flush">
                                <ListGroup.Item className="px-0 bg-transparent border-bottom-0 d-flex justify-content-between text-muted">
                                    <span>Items</span>
                                    <span>₹{itemsPrice.toFixed(2)}</span>
                                </ListGroup.Item>
                                <ListGroup.Item className="px-0 bg-transparent border-bottom-0 d-flex justify-content-between text-muted">
                                    <span>Shipping</span>
                                    <span>₹{shippingPrice.toFixed(2)}</span>
                                </ListGroup.Item>
                                <ListGroup.Item className="px-0 bg-transparent border-bottom-0 d-flex justify-content-between text-muted">
                                    <span>GST Tax (5%)</span>
                                    <span>₹{taxPrice.toFixed(2)}</span>
                                </ListGroup.Item>

                                <ListGroup.Item className="px-0 py-3 bg-transparent border-bottom-0">
                                    <InputGroup>
                                        <Form.Control
                                            placeholder="Promo Code (Try JETPURI20)"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            className="shadow-none border-1 bg-light"
                                        />
                                        <Button variant="outline-primary" onClick={applyPromo}>Apply</Button>
                                    </InputGroup>
                                    {discount > 0 && <p className="text-success mt-2 mb-0 small fw-bold">Discount Applied: -₹{discount.toFixed(2)}</p>}
                                </ListGroup.Item>

                                <ListGroup.Item className="px-0 bg-transparent border-bottom d-flex justify-content-between fw-bold fs-4 mt-3">
                                    <span>Total</span>
                                    <span className="text-primary">₹{totalPrice}</span>
                                </ListGroup.Item>

                                <ListGroup.Item className="px-0 bg-transparent border-0 mt-4">
                                    <Button
                                        type="button"
                                        className="w-100 rounded-pill py-3 fw-bold shadow-sm"
                                        onClick={placeOrderHandler}
                                        style={{ background: 'var(--primary)' }}
                                    >
                                        Complete Purchase
                                    </Button>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default PlaceOrderScreen;
