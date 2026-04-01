import { useContext, useEffect, useState } from 'react';
import { Container, Table, Button, Badge } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaArrowLeft, FaCheck } from 'react-icons/fa';
import axios from 'axios';

const AdminOrderListScreen = () => {
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();
    const [allOrders, setAllOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userInfo || userInfo.role !== 'admin') {
            navigate('/login');
        } else {
            const fetchOrders = async () => {
                try {
                    const { data } = await axios.get('http://localhost:5000/api/orders');
                    setAllOrders(data);
                    setLoading(false);
                } catch (error) {
                    console.error(error);
                    setLoading(false);
                }
            };
            fetchOrders();
        }
    }, [userInfo, navigate]);

    if (!userInfo || userInfo.role !== 'admin') return null;

    return (
        <Container className="py-5" style={{ minHeight: '80vh' }}>
            <Link className="btn btn-light mb-4 shadow-sm px-4 rounded-pill fw-semibold" to="/dashboard">
                <FaArrowLeft className="me-2 mb-1" /> Back to Admin Dashboard
            </Link>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-primary mb-0">Global Orders Desk</h2>
                <Badge bg="info" pill className="fs-6 px-3 py-2">Total Orders: {allOrders.length}</Badge>
            </div>

            {loading ? (
                <h4 className="text-center py-5 text-muted">Loading Global Orders...</h4>
            ) : allOrders.length === 0 ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">No orders placed yet.</h4>
                </div>
            ) : (
                <Table responsive hover className="shadow-sm rounded-4 overflow-hidden bg-white align-middle">
                    <thead className="bg-dark text-white">
                        <tr>
                            <th className="py-3 px-4 fw-semibold border-0">ORDER ID</th>
                            <th className="py-3 px-4 fw-semibold border-0">CUSTOMER USER</th>
                            <th className="py-3 px-4 fw-semibold border-0">DATE</th>
                            <th className="py-3 px-4 fw-semibold border-0">TOTAL</th>
                            <th className="py-3 px-4 fw-semibold border-0 text-center">PAID</th>
                            <th className="py-3 px-4 fw-semibold border-0 text-center">DELIVERED</th>
                            <th className="py-3 px-4 fw-semibold border-0 text-center">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allOrders.map((order) => (
                            <tr key={order._id}>
                                <td className="py-3 px-4 fw-bold">{order._id.substring(0, 8)}...</td>
                                <td className="py-3 px-4">{order.userEmail}</td>
                                <td className="py-3 px-4 text-muted">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="py-3 px-4 fw-semibold text-primary">₹{order.totalPrice.toFixed(2)}</td>
                                <td className="py-3 px-4 text-center">
                                    {order.isPaid ? (
                                        <FaCheck className="text-success fs-5" />
                                    ) : (
                                        <Badge bg="danger" className="rounded-pill px-2 py-1">Pending</Badge>
                                    )}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    {order.isDelivered ? (
                                        <FaCheck className="text-success fs-5" />
                                    ) : (
                                        <Badge bg="warning" text="dark" className="rounded-pill px-2 py-1">Not Shipped</Badge>
                                    )}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <Button as={Link} to={`/order/${order._id}`} variant="outline-primary" size="sm" className="rounded-pill px-3 me-2">
                                        <FaEye className="mb-1" /> View
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
};

export default AdminOrderListScreen;
