import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Badge, NavDropdown } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaUserTie, FaUserShield, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
    const { cartItems } = useContext(CartContext);
    const { userInfo, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const logoutHandler = () => {
        logout();
        navigate('/login');
    };

    return (
        <header>
            <Navbar expand="lg" collapseOnSelect className="shadow-sm py-3 bg-white" sticky="top">
                <Container>
                    <Navbar.Brand as={Link} to="/" className="brand fw-bold text-primary fs-3">
                        Jetpuri Saree
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto nav-links gap-3 align-items-center">
              
              <NavDropdown title={<span className="fw-semibold text-dark">Shop by Category</span>} id="category-dropdown" className="me-2">
                <NavDropdown.Item as={Link} to="/category/Silk">Silk Sarees</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/Cotton">Cotton Sarees</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/Party Wear">Party Wear</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/Designer">Designer Collection</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/category/Wedding">Wedding Bridal</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/category/Traditional">Traditional Art</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link as={Link} to="/cart" className="d-flex align-items-center fw-semibold text-dark">
                <FaShoppingCart className="me-2" /> Cart
                {cartItems.length > 0 && (
                  <Badge pill bg="secondary" className="ms-2">
                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                  </Badge>
                )}
              </Nav.Link>

              {userInfo ? (
                <NavDropdown 
                  title={
                    <span className="fw-semibold text-dark d-flex align-items-center">
                      {userInfo.role === 'admin' && <FaUserShield className="me-2 text-primary" />}
                      {userInfo.role === 'employee' && <FaUserTie className="me-2 text-primary" />}
                      {userInfo.role === 'customer' && <FaUser className="me-2 text-primary" />}
                      {userInfo.name}
                    </span>
                  } 
                  id="username"
                >
                                    <NavDropdown.Item as={Link} to="/dashboard" className="d-flex align-items-center">
                                        <FaTachometerAlt className="me-2" /> Dashboard
                                    </NavDropdown.Item>

                                    <NavDropdown.Divider />
                                    <NavDropdown.Item onClick={logoutHandler} className="d-flex align-items-center text-danger">
                                        <FaSignOutAlt className="me-2" /> Logout
                                    </NavDropdown.Item>
                                </NavDropdown>
                            ) : (
                                <Nav.Link as={Link} to="/login" className="d-flex align-items-center fw-semibold text-dark">
                                    <FaUser className="me-2" /> Sign In
                                </Nav.Link>
                            )}

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
};

export default Header;
