import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Row, Col, ListGroup, Image, Card, Container, Alert, Badge } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const OrderScreen = () => {
    const { id: orderId } = useParams();
    const [order, setOrder] = useState({});
    const [loading, setLoading] = useState(true);
    const { userInfo } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/orders/${orderId}`);
                setOrder(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchOrder();
    }, [orderId]);

    const payOrderHandler = async () => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${orderId}/pay`);
            alert('Payment Successful!');
            setOrder({ ...order, isPaid: true, paidAt: new Date().toISOString() });
        } catch (error) {
            alert('Payment failed');
        }
    };

    if (loading) {
        return <Container className="py-5"><h2 className="text-center">Loading Order...</h2></Container>;
    }

    if (!order.userEmail) {
        return <Container className="py-5"><h2 className="text-center text-danger">Order Not Found</h2></Container>;
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">Order ID: <span className="text-primary">{order._id}</span></h2>
            <Row className="gy-4">
                <Col md={8}>
                    <ListGroup variant="flush" className="gap-4">
                        <ListGroup.Item className="border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h4 className="fw-bold mb-3">Shipping Overview</h4>
                            <p className="mb-2"><strong>Name / Email:</strong> {order.userEmail}</p>
                            <p className="mb-3">
                                <strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
                                {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                            </p>
                            {order.isDelivered ? (
                                <Alert variant="success" className="d-flex align-items-center mb-0 py-2">
                                    <FaCheckCircle className="me-2" /> Delivered on {new Date(order.deliveredAt).toLocaleString()}
                                </Alert>
                            ) : (
                                <Alert variant="warning" className="d-flex align-items-center mb-0 py-2">
                                    <FaExclamationCircle className="me-2" /> Not Delivered Yet
                                </Alert>
                            )}
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h4 className="fw-bold mb-3">Payment Method</h4>
                            <p className="mb-3"><strong>Selected: </strong> {order.paymentMethod}</p>
                            {order.isPaid ? (
                                <Alert variant="success" className="d-flex align-items-center mb-0 py-2">
                                    <FaCheckCircle className="me-2" /> Paid on {new Date(order.paidAt).toLocaleString()}
                                </Alert>
                            ) : (
                                <Alert variant="danger" className="d-flex align-items-center mb-0 py-2">
                                    <FaExclamationCircle className="me-2" /> Not Paid
                                    {!order.isPaid && userInfo.role === 'customer' && (
                                        <Badge bg="primary" style={{ cursor: 'pointer' }} className="ms-auto p-2 rounded-pill" onClick={payOrderHandler}>
                                            Simulate Payment Now
                                        </Badge>
                                    )}
                                </Alert>
                            )}
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h4 className="fw-bold mb-4">Order Items</h4>
                            {order.orderItems.length === 0 ? <p>Order is empty</p> : (
                                <ListGroup variant="flush">
                                    {order.orderItems.map((item, index) => (
                                        <ListGroup.Item key={index} className="px-0 py-3 border-bottom bg-transparent">
                                            <Row className="align-items-center">
                                                <Col md={2}>
                                                    <Image src={item.image} alt={item.name} fluid rounded className="w-100" style={{ objectFit: 'cover', height: '60px' }} />
                                                </Col>
                                                <Col>
                                                    <Link to={`/saree/${item.product}`} className="text-decoration-none fw-bold text-dark">{item.name}</Link>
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
                            <h4 className="fw-bold mb-4">Final Receipt</h4>
                            <ListGroup variant="flush">
                                <ListGroup.Item className="px-0 bg-transparent border-bottom-0 d-flex justify-content-between text-muted">
                                    <span>Shipping</span>
                                    <span>₹{order.shippingPrice.toFixed(2)}</span>
                                </ListGroup.Item>
                                <ListGroup.Item className="px-0 bg-transparent border-bottom-0 d-flex justify-content-between text-muted">
                                    <span>GST Tax (5%)</span>
                                    <span>₹{order.taxPrice.toFixed(2)}</span>
                                </ListGroup.Item>

                                <ListGroup.Item className="px-0 bg-transparent border-bottom d-flex justify-content-between fw-bold fs-4 mt-3">
                                    <span>Total Paid</span>
                                    <span className="text-primary">₹{order.totalPrice.toFixed(2)}</span>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default OrderScreen;
