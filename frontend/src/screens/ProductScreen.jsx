import { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Row, Col, Image, ListGroup, Card, Button, Form, Container } from 'react-bootstrap';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';

const ProductScreen = () => {
    const [product, setProduct] = useState({});
    const [qty, setQty] = useState(1);
    const { id: productId } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/sarees/${productId}`);
                setProduct(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchProduct();
    }, [productId]);

    const addToCartHandler = () => {
        addToCart(product, qty);
        navigate('/cart');
    };

    if (!product.name) {
        return <Container className="py-5"><h2 className="text-center">Loading...</h2></Container>;
    }

    return (
        <Container className="py-5">
            <Link className="btn btn-light mb-4 shadow-sm px-4 rounded-pill fw-semibold" to="/">
                <FaArrowLeft className="me-2 mb-1" /> Go Back
            </Link>
            <Row className="gy-4">
                <Col md={5}>
                    <Image src={product.image} alt={product.name} fluid rounded className="shadow-sm w-100" style={{ objectFit: 'cover' }} />
                </Col>
                <Col md={4}>
                    <ListGroup variant="flush" className="bg-transparent mb-4">
                        <ListGroup.Item className="bg-transparent border-0 px-0 pb-1">
                            <h3 className="fw-bold mb-1">{product.name}</h3>
                        </ListGroup.Item>
                        <ListGroup.Item className="bg-transparent border-0 px-0 pt-0 pb-3">
                            <div className="d-flex align-items-center text-danger fw-bold small bg-danger bg-opacity-10 d-inline-block px-3 py-1 rounded-pill mt-2">
                                🔥 {Math.floor(Math.random() * 50) + 15} customers bought this product recently!
                            </div>
                        </ListGroup.Item>
                        <ListGroup.Item className="bg-transparent border-0 px-0 text-muted fs-5 mb-3">
                            {product.description}
                        </ListGroup.Item>
                        <ListGroup.Item className="bg-transparent border-0 px-0 fs-5 mb-3">
                            <strong>Fabric:</strong> {product.fabric}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm rounded-4">
                        <ListGroup variant="flush" className="rounded-4">
                            <ListGroup.Item className="py-4 px-4 bg-transparent border-bottom">
                                <Row>
                                    <Col className="fs-5 text-muted">Price:</Col>
                                    <Col>
                                        <strong className="fs-3 text-primary fw-bold">₹{product.price}</strong>
                                    </Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item className="py-4 px-4 bg-transparent border-bottom">
                                <Row>
                                    <Col className="fs-5 text-muted">Status:</Col>
                                    <Col>
                                        <strong className="fs-5">{product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}</strong>
                                    </Col>
                                </Row>
                            </ListGroup.Item>

                            {product.countInStock > 0 && (
                                <ListGroup.Item className="py-4 px-4 bg-transparent border-bottom">
                                    <Row className="align-items-center">
                                        <Col className="fs-5 text-muted">Qty</Col>
                                        <Col>
                                            <Form.Select
                                                value={qty}
                                                onChange={(e) => setQty(Number(e.target.value))}
                                                className="shadow-none border-1 bg-light rounded-3 py-2"
                                            >
                                                {[...Array(product.countInStock).keys()].map(x => (
                                                    <option key={x + 1} value={x + 1}>
                                                        {x + 1}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                            )}

                            <ListGroup.Item className="py-4 px-4 bg-transparent border-0">
                                <Button
                                    className="w-100 rounded-pill py-3 btn-primary border-0 fw-bold fs-5 shadow-sm"
                                    disabled={product.countInStock === 0}
                                    onClick={addToCartHandler}
                                    style={{ background: 'var(--primary)' }}
                                >
                                    Add To Cart
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductScreen;
