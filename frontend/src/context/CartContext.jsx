import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(
        localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : []
    );
    const [shippingAddress, setShippingAddress] = useState(
        localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')) : {}
    );
    const [paymentMethod, setPaymentMethod] = useState(
        localStorage.getItem('paymentMethod') ? JSON.parse(localStorage.getItem('paymentMethod')) : 'PayPal'
    );

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, qty) => {
        const existItem = cartItems.find(x => x._id === product._id);
        if (existItem) {
            setCartItems(cartItems.map(x => x._id === existItem._id ? { ...existItem, qty } : x));
        } else {
            setCartItems([...cartItems, { ...product, qty }]);
        }
    };

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter(x => x._id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const saveShippingAddress = (data) => {
        setShippingAddress(data);
        localStorage.setItem('shippingAddress', JSON.stringify(data));
    };

    const savePaymentMethod = (data) => {
        setPaymentMethod(data);
        localStorage.setItem('paymentMethod', JSON.stringify(data));
    };

    return (
        <CartContext.Provider value={{ cartItems, shippingAddress, paymentMethod, addToCart, removeFromCart, clearCart, saveShippingAddress, savePaymentMethod }}>
            {children}
        </CartContext.Provider>
    );
};
