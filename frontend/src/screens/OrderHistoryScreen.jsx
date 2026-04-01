import { useContext, useEffect, useState } from 'react';
import { Container, Table, Button, Badge } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';

const OrderHistoryScreen = () => {
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        } else {
            const fetchOrders = async () => {
                try {
                    const { data } = await axios.get(`http://localhost:5000/api/orders/myorders/${userInfo.email}`);
                    setOrders(data);
                    setLoading(false);
                } catch (err) {
                    console.error(err);
                    setLoading(false);
                }
            };
            fetchOrders();
        }
    }, [userInfo, navigate]);

    return (
        <Container className="py-5" style={{ minHeight: '80vh' }}>
            <Link className="btn btn-light mb-4 shadow-sm px-4 rounded-pill fw-semibold" to="/dashboard">
                <FaArrowLeft className="me-2 mb-1" /> Back to Dashboard
            </Link>

            <h2 className="fw-bold mb-4 text-primary">My Order History</h2>

            {loading ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">Loading orders...</h4>
                </div>
            ) : orders.length === 0 ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">You have no previous orders.</h4>
                </div>
            ) : (
                <Table responsive hover className="shadow-sm rounded-4 overflow-hidden bg-white align-middle">
                    <thead className="bg-light">
                        <tr>
                            <th className="py-3 px-4 fw-semibold text-muted">ORDER ID</th>
                            <th className="py-3 px-4 fw-semibold text-muted">DATE</th>
                            <th className="py-3 px-4 fw-semibold text-muted">TOTAL</th>
                            <th className="py-3 px-4 fw-semibold text-muted text-center">PAYMENT STATUS</th>
                            <th className="py-3 px-4 fw-semibold text-muted text-center">DELIVERY STATUS</th>
                            <th className="py-3 px-4 fw-semibold text-muted text-center">ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td className="py-3 px-4 fw-bold">{order._id}</td>
                                <td className="py-3 px-4 text-muted">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="py-3 px-4 fw-semibold">₹{order.totalPrice.toFixed(2)}</td>
                                <td className="py-3 px-4 text-center">
                                    {order.isPaid ? (
                                        <Badge bg="success" className="px-3 py-2 rounded-pill">Paid</Badge>
                                    ) : (
                                        <Badge bg="danger" className="px-3 py-2 rounded-pill">Pending</Badge>
                                    )}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    {order.isDelivered ? (
                                        <Badge bg="success" className="px-3 py-2 rounded-pill">Delivered</Badge>
                                    ) : (
                                        <Badge bg="warning" text="dark" className="px-3 py-2 rounded-pill">Processing</Badge>
                                    )}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <Button as={Link} to={`/order/${order._id}`} variant="outline-primary" size="sm" className="rounded-pill px-3">
                                        <FaEye className="me-1 mb-1" /> Details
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

export default OrderHistoryScreen;
