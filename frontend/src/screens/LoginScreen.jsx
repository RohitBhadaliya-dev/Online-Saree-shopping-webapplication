import { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col, Container, Card } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('customer');

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();
    const { search } = useLocation();
    const redirectParams = new URLSearchParams(search);
    const redirect = redirectParams.get('redirect') || '/dashboard';

    const submitHandler = (e) => {
        e.preventDefault();
        // Use the simulated login which assigns the chosen role
        login(email, role);
        navigate(redirect);
    };

    return (
        <Container className="py-5" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <Row className="justify-content-md-center w-100">
                <Col xs={12} md={6} lg={5}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <Card.Header className="bg-primary text-white text-center py-4 border-0">
                            <h3 className="mb-0 fw-bold">Login Portal</h3>
                            <p className="mb-0 text-white-50">Select your role to sign in</p>
                        </Card.Header>
                        <Card.Body className="p-4 p-md-5 bg-white">
                            <Form onSubmit={submitHandler}>
                                <Form.Group className="mb-4" controlId="role">
                                    <Form.Label className="fw-semibold text-muted">Select Role</Form.Label>
                                    <Form.Select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="py-2 px-3 bg-light border-0 shadow-sm"
                                    >
                                        <option value="customer">Customer</option>
                                        <option value="employee">Employee / Staff</option>
                                        <option value="admin">Administrator</option>
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="email">
                                    <Form.Label className="fw-semibold text-muted">Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder={`Enter ${role} email`}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="py-2 px-3 bg-light border-0 shadow-sm"
                                        required
                                    />
                                </Form.Group>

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

                                <div className="d-grid gap-2 mb-4 mt-5">
                                    <Button type="submit" variant="primary" className="py-2 fw-bold shadow-sm rounded-pill border-0" size="lg">
                                        {role === 'admin' ? 'Login as Admin' : role === 'employee' ? 'Login as Employee' : 'Sign In'}
                                    </Button>
                                </div>
                            </Form>

                            <Row className="py-3 text-center">
                                <Col>
                                    <span className="text-muted">New Customer? </span>
                                    <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-primary fw-bold text-decoration-none">
                                        Create an Account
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

export default LoginScreen;
