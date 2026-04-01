import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Form, Button, Card, Container } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { FaTrash } from 'react-icons/fa';

const CartScreen = () => {
    const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
    const navigate = useNavigate();

    const checkoutHandler = () => {
        navigate('/login?redirect=shipping');
    };

    return (
        <Container className="py-5">
            <Row className="gy-4">
                <Col lg={8}>
                    <h2 className="mb-4 fw-bold">Shopping Cart</h2>
                    {cartItems.length === 0 ? (
                        <div className="p-4 bg-white rounded-4 shadow-sm text-muted fs-5">
                            Your cart is empty <Link to="/" className="text-primary fw-bold ms-3 text-decoration-none">Go Back to Shop</Link>
                        </div>
                    ) : (
                        <ListGroup variant="flush" className="bg-transparent gap-3">
                            {cartItems.map((item) => (
                                <ListGroup.Item key={item._id} className="bg-white border-0 p-4 rounded-4 shadow-sm">
                                    <Row className="align-items-center gy-3">
                                        <Col xs={4} md={2}>
                                            <Image src={item.image} alt={item.name} fluid rounded className="w-100" style={{ objectFit: 'cover', height: '100px' }} />
                                        </Col>
                                        <Col xs={8} md={4}>
                                            <Link to={`/saree/${item._id}`} className="text-decoration-none text-dark fw-bold fs-5">{item.name}</Link>
                                        </Col>
                                        <Col xs={4} md={2} className="fw-bold text-primary fs-5 text-md-center">
                                            ₹{item.price}
                                        </Col>
                                        <Col xs={4} md={2}>
                                            <Form.Select
                                                value={item.qty}
                                                onChange={(e) => addToCart(item, Number(e.target.value))}
                                                className="shadow-none border-1 bg-light rounded-3 py-2"
                                            >
                                                {[...Array(item.countInStock).keys()].map(x => (
                                                    <option key={x + 1} value={x + 1}>
                                                        {x + 1}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Col>
                                        <Col xs={4} md={2} className="text-end text-md-center">
                                            <Button
                                                type="button"
                                                variant="light"
                                                onClick={() => removeFromCart(item._id)}
                                                className="text-danger border-0 bg-light rounded-circle p-3 shadow-sm hover-danger"
                                            >
                                                <FaTrash />
                                            </Button>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    )}
                </Col>

                <Col lg={4}>
                    <Card className="border-0 shadow-sm rounded-4 position-sticky" style={{ top: '100px' }}>
                        <ListGroup variant="flush" className="rounded-4">
                            <ListGroup.Item className="p-4 bg-transparent">
                                <h4 className="fw-bold mb-3 text-muted">Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items</h4>
                                <div className="display-6 text-primary fw-bold mb-4">
                                    ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                                </div>
                                <Button
                                    className="w-100 rounded-pill py-3 btn-primary border-0 fw-bold fs-5 shadow-sm"
                                    disabled={cartItems.length === 0}
                                    onClick={checkoutHandler}
                                    style={{ background: 'var(--primary)' }}
                                >
                                    Proceed To Checkout
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CartScreen;
