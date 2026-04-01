import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col, Container, Card } from 'react-bootstrap';

const RegisterScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();
    const { search } = useLocation();
    const redirectParams = new URLSearchParams(search);
    const redirect = redirectParams.get('redirect') || '/';

    const submitHandler = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Passwords do not match');
        } else {
            // Placeholder for actual signup logic
            console.log('Registration attempt with', name, email, password);
            navigate(redirect);
        }
    };

    return (
        <Container className="py-5" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <Row className="justify-content-md-center w-100">
                <Col xs={12} md={7} lg={6}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <Card.Header className="bg-primary text-white text-center py-4 border-0">
                            <h3 className="mb-0 fw-bold">Create Account</h3>
                            <p className="mb-0 text-white-50">Join Jetpuri Saree today</p>
                        </Card.Header>
                        <Card.Body className="p-4 p-md-5 bg-white">
                            <Form onSubmit={submitHandler}>
                                <Form.Group className="mb-4" controlId="name">
                                    <Form.Label className="fw-semibold text-muted">Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="py-2 px-3 bg-light border-0 shadow-sm"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="email">
                                    <Form.Label className="fw-semibold text-muted">Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="py-2 px-3 bg-light border-0 shadow-sm"
                                        required
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-4" controlId="password">
                                            <Form.Label className="fw-semibold text-muted">Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                placeholder="Enter password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="py-2 px-3 bg-light border-0 shadow-sm"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-4" controlId="confirmPassword">
                                            <Form.Label className="fw-semibold text-muted">Confirm Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                placeholder="Confirm password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                className="py-2 px-3 bg-light border-0 shadow-sm"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <div className="d-grid gap-2 mb-4 mt-4">
                                    <Button type="submit" variant="primary" className="py-2 fw-bold shadow-sm rounded-pill border-0" size="lg">
                                        Sign Up
                                    </Button>
                                </div>
                            </Form>

                            <Row className="py-3 text-center">
                                <Col>
                                    <span className="text-muted">Already have an account? </span>
                                    <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-primary fw-bold text-decoration-none">
                                        Sign In
                                    </Link>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default RegisterScreen;
