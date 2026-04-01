import { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Product from '../components/Product';
import { FaArrowLeft } from 'react-icons/fa';

const CategoryScreen = () => {
    const [products, setProducts] = useState([]);
    const { categoryName } = useParams();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/sarees?category=${encodeURIComponent(categoryName)}`);
                setProducts(data);
            } catch (error) {
                console.error('Error fetching category products:', error);
            }
        };

        fetchProducts();
    }, [categoryName]);

    return (
        <Container className="py-5">
            <Link className="btn btn-light mb-4 shadow-sm px-4 rounded-pill fw-semibold" to="/">
                <FaArrowLeft className="me-2 mb-1" /> Back to Home
            </Link>

            <div className="mb-5 pb-3 border-bottom">
                <h2 className="fw-bold display-5 text-primary">
                    {categoryName} Collection
                </h2>
                <p className="text-muted fs-5">
                    Browse our exclusive selection of authentic {categoryName.toLowerCase()} sarees.
                </p>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">No sarees found in this category right now.</h4>
                </div>
            ) : (
                <Row className="g-4">
                    {products.map((product) => (
                        <Col key={product._id} xs={12} sm={6} md={4} lg={3}>
                            <Product product={product} />
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
};

export default CategoryScreen;
