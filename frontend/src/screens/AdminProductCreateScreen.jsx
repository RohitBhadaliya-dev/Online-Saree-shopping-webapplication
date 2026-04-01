import { useState, useContext, useEffect } from 'react';
import { Form, Button, Container, Card, Row, Col } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';

const AdminProductCreateScreen = () => {
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    const [fabric, setFabric] = useState('');
    const [countInStock, setCountInStock] = useState(0);
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (!userInfo || userInfo.role !== 'admin') {
            navigate('/login');
        }
    }, [userInfo, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/sarees', {
                name,
                price,
                image,
                category,
                fabric,
                countInStock,
                description
            });
            alert('Item successfully created!');
            navigate('/');
        } catch (error) {
            alert('Failed to create item');
            console.error(error);
        }
    };

    if (!userInfo || userInfo.role !== 'admin') return null;

    return (
        <Container className="py-5 d-flex justify-content-center">
            <Card className="shadow-lg border-0 rounded-4 w-100" style={{ maxWidth: '700px' }}>
                <Card.Body className="p-5">
                    <Link className="btn btn-light mb-4 shadow-sm px-4 rounded-pill fw-semibold" to="/dashboard">
                        <FaArrowLeft className="me-2 mb-1" /> Back to Dashboard
                    </Link>

                    <h2 className="fw-bold mb-4 text-center text-primary">Add New Item</h2>
                    <Form onSubmit={submitHandler}>
                        <Form.Group className="mb-4" controlId="name">
                            <Form.Label className="fw-semibold text-muted">Item Name</Form.Label>
                            <Form.Control type="name" placeholder="Enter name" value={name} required onChange={(e) => setName(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                        </Form.Group>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-4" controlId="price">
                                    <Form.Label className="fw-semibold text-muted">Price (₹)</Form.Label>
                                    <Form.Control type="number" placeholder="Enter price" value={price} required onChange={(e) => setPrice(Number(e.target.value))} className="bg-light border-0 py-2 shadow-sm" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-4" controlId="countInStock">
                                    <Form.Label className="fw-semibold text-muted">Count In Stock</Form.Label>
                                    <Form.Control type="number" placeholder="Enter count" value={countInStock} required onChange={(e) => setCountInStock(Number(e.target.value))} className="bg-light border-0 py-2 shadow-sm" />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-4" controlId="image">
                            <Form.Label className="fw-semibold text-muted">Image URL</Form.Label>
                            <Form.Control type="text" placeholder="Enter image url (ex: /images/saree1.jpg)" value={image} required onChange={(e) => setImage(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                        </Form.Group>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-4" controlId="category">
                                    <Form.Label className="fw-semibold text-muted">Category</Form.Label>
                                    <Form.Control type="text" placeholder="Enter category (ex: Silk)" value={category} required onChange={(e) => setCategory(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-4" controlId="fabric">
                                    <Form.Label className="fw-semibold text-muted">Fabric Type</Form.Label>
                                    <Form.Control type="text" placeholder="Enter fabric" value={fabric} required onChange={(e) => setFabric(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-4" controlId="description">
                            <Form.Label className="fw-semibold text-muted">Description</Form.Label>
                            <Form.Control as="textarea" rows={3} placeholder="Enter description" value={description} required onChange={(e) => setDescription(e.target.value)} className="bg-light border-0 py-2 shadow-sm" />
                        </Form.Group>

                        <Button type="submit" variant="primary" className="w-100 rounded-pill py-3 fw-bold shadow-sm" style={{ background: 'var(--primary)' }}>
                            Add Product
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AdminProductCreateScreen;
