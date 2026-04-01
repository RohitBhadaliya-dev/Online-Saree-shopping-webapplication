import { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import axios from 'axios';
import Product from '../components/Product';

const HomeScreen = () => {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('');

    const categories = ['All', 'Silk', 'Cotton', 'Party Wear', 'Designer', 'Wedding', 'Traditional'];

    useEffect(() => {
        const fetchProducts = async () => {
            const url = category && category !== 'All'
                ? `http://localhost:5000/api/sarees?category=${category}`
                : 'http://localhost:5000/api/sarees';
            const { data } = await axios.get(url);
            setProducts(data);
        };

        fetchProducts();
    }, [category]);

    return (
        <Container className="py-5">
            <div className="hero-gradient p-5 text-center rounded-4 mb-5 shadow-sm border position-relative overflow-hidden" style={{ borderColor: 'var(--secondary)' }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className="display-4 fw-bold mb-3 font-playfair text-primary">Experience True Jetpuri Elegance</h1>
                    <p className="lead text-muted mb-0">Discover the finest collection of premium ethnic sarees crafted for every timeless occasion.</p>
                </div>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
                {categories.map(c => (
                    <Button
                        key={c}
                        onClick={() => setCategory(c)}
                        variant={category === c || (category === '' && c === 'All') ? 'primary' : 'light'}
                        className="rounded-pill px-4 py-2 shadow-sm border-0 fw-semibold"
                        style={{
                            background: category === c || (category === '' && c === 'All') ? 'var(--primary)' : 'white',
                            color: category === c || (category === '' && c === 'All') ? 'white' : 'var(--text-main)',
                        }}
                    >
                        {c}
                    </Button>
                ))}
            </div>

            <h2 className="mb-4 fw-bold">{category === '' || category === 'All' ? 'Latest Products' : `${category} Sarees`}</h2>
            <Row className="g-4">
                {products.map((product) => (
                    <Col key={product._id} xs={12} sm={6} md={4} lg={3}>
                        <Product product={product} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default HomeScreen;
