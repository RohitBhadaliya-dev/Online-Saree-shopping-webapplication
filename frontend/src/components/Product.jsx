import { Card, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar, FaShoppingCart } from 'react-icons/fa';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Rating = ({ value, text }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (value >= i) {
            stars.push(<FaStar key={i} color="#f39c12" />);
        } else if (value >= i - 0.5) {
            stars.push(<FaStarHalfAlt key={i} color="#f39c12" />);
        } else {
            stars.push(<FaRegStar key={i} color="#f39c12" />);
        }
    }

    return (
        <div className="product-rating d-flex align-items-center">
            <span>{stars}</span>
            <span className="ms-2 text-muted small">{text && text}</span>
        </div>
    );
};

const Product = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();

    const addToCartHandler = (e) => {
        e.preventDefault();
        addToCart(product, 1);
        navigate('/cart');
    };

    return (
        <Card className="product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
            <Link to={`/saree/${product._id}`}>
                <Card.Img src={product.image} variant="top" className="product-image" />
            </Link>
            <Card.Body className="d-flex flex-column p-4">
                <Link to={`/saree/${product._id}`} className="text-decoration-none">
                    <Card.Title as="h5" className="product-name text-dark fw-bold mb-3">
                        {product.name}
                    </Card.Title>
                </Link>
                <Card.Text as="div" className="mb-3">
                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />
                </Card.Text>
                <Card.Text as="h4" className="product-price mt-auto text-primary fw-bold mb-3">
                    ₹{product.price}
                </Card.Text>

                <div className="d-flex gap-2 mt-auto">
                    <Button
                        variant="primary"
                        className="w-100 rounded-pill fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2"
                        onClick={addToCartHandler}
                        disabled={product.countInStock === 0}
                    >
                        <FaShoppingCart /> {product.countInStock === 0 ? 'Out of Stock' : 'Buy Now'}
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default Product;
