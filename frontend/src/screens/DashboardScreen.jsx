import { useContext, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaUsers, FaBoxOpen, FaClipboardList, FaChartLine, FaTruckLoading, FaHeadset, FaShoppingBag, FaUserEdit, FaMapMarkerAlt } from 'react-icons/fa';

const DashboardScreen = () => {
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        }
    }, [userInfo, navigate]);

    if (!userInfo) return null;

    // Render components strictly based on the authenticated user's Role
    return (
        <div className="bg-light py-5" style={{ minHeight: '80vh' }}>
            <Container>
                <Row className="mb-4">
                    <Col>
                        <h2 className="fw-bold">
                            Welcome back, <span className="text-primary">{userInfo.name}</span>
                        </h2>
                        <p className="text-muted fs-5">
                            You are logged in via the <strong className="text-dark bg-white shadow-sm px-2 py-1 rounded-3">{userInfo.role.toUpperCase()}</strong> portal.
                        </p>
                    </Col>
                </Row>

                {/* ADMIN DASHBOARD */}
                {userInfo.role === 'admin' && (
                    <Row className="gy-4">
                        <Col md={6} lg={3}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4 hover-danger" style={{ transition: '0.3s' }}>
                                <FaUsers className="display-4 text-primary mx-auto mb-3" />
                                <h5 className="fw-bold">User Management</h5>
                                <p className="text-muted small">Manage customers, employees, and roles</p>
                                <Button variant="outline-primary" className="rounded-pill mt-auto">View Users</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={3}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4" style={{ transition: '0.3s' }}>
                                <FaBoxOpen className="display-4 text-primary mx-auto mb-3" />
                                <h5 className="fw-bold">Global Inventory</h5>
                                <p className="text-muted small">Add, edit, or delete saree listings</p>
                                <Button as={Link} to="/admin/product/create" variant="outline-primary" className="rounded-pill mt-auto">Manage Stock</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={3}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4" style={{ transition: '0.3s' }}>
                                <FaClipboardList className="display-4 text-primary mx-auto mb-3" />
                                <h5 className="fw-bold">All Orders</h5>
                                <p className="text-muted small">Track and finalize worldwide orders</p>
                                <Button as={Link} to="/admin/orderlist" variant="outline-primary" className="rounded-pill mt-auto">Order Desk</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={3}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4" style={{ transition: '0.3s' }}>
                                <FaChartLine className="display-4 text-primary mx-auto mb-3" />
                                <h5 className="fw-bold">Sales Analytics</h5>
                                <p className="text-muted small">View revenue and trending metrics</p>
                                <Button variant="outline-primary" className="rounded-pill mt-auto">Open Reports</Button>
                            </Card>
                        </Col>
                    </Row>
                )}

                {/* EMPLOYEE DASHBOARD */}
                {userInfo.role === 'employee' && (
                    <Row className="gy-4">
                        <Col md={6} lg={4}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4" style={{ transition: '0.3s' }}>
                                <FaTruckLoading className="display-4 text-success mx-auto mb-3" />
                                <h5 className="fw-bold">Fulfillment queue</h5>
                                <p className="text-muted small">Package and ship out active customer orders pending dispatch.</p>
                                <Button variant="outline-success" className="rounded-pill mt-auto">Ship Orders</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4" style={{ transition: '0.3s' }}>
                                <FaBoxOpen className="display-4 text-success mx-auto mb-3" />
                                <h5 className="fw-bold">Stock Reconciliation</h5>
                                <p className="text-muted small">Update warehouse inventory counts for Sarees dynamically.</p>
                                <Button variant="outline-success" className="rounded-pill mt-auto">Count Stock</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4" style={{ transition: '0.3s' }}>
                                <FaHeadset className="display-4 text-success mx-auto mb-3" />
                                <h5 className="fw-bold">Support Tickets</h5>
                                <p className="text-muted small">Respond to inquiries and handle Jetpuri customer support.</p>
                                <Button variant="outline-success" className="rounded-pill mt-auto">Help Center</Button>
                            </Card>
                        </Col>
                    </Row>
                )}

                {/* CUSTOMER DASHBOARD */}
                {userInfo.role === 'customer' && (
                    <Row className="gy-4">
                        <Col md={6} lg={4}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4">
                                <FaShoppingBag className="display-4 text-info mx-auto mb-3" />
                                <h5 className="fw-bold">My Purchases</h5>
                                <p className="text-muted small">View your current and previous saree orders.</p>
                                <Button as={Link} to="/orderhistory" variant="outline-info" className="rounded-pill mt-auto">Order History</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4">
                                <FaUserEdit className="display-4 text-info mx-auto mb-3" />
                                <h5 className="fw-bold">Account Details</h5>
                                <p className="text-muted small">Update your email, password, and personal info.</p>
                                <Button variant="outline-info" className="rounded-pill mt-auto">Edit Profile</Button>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 text-center p-4">
                                <FaMapMarkerAlt className="display-4 text-info mx-auto mb-3" />
                                <h5 className="fw-bold">Saved Addresses</h5>
                                <p className="text-muted small">Manage your shipping and billing locations.</p>
                                <Button variant="outline-info" className="rounded-pill mt-auto">Address Book</Button>
                            </Card>
                        </Col>
                    </Row>
                )}
            </Container>
        </div>
    );
};

export default DashboardScreen;
