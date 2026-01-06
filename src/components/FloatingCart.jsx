import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './FloatingCart.css';

const FloatingCart = () => {
    const { getCartCount } = useCart();
    const cartCount = getCartCount();

    return (
        <div className="moderncart-floating-cart">
            <Link to="/cart">
                <button className="floating-cart-button" aria-label="View Cart">
                    <ShoppingBag size={24} />
                    {cartCount > 0 && (
                        <span className="floating-cart-badge">{cartCount}</span>
                    )}
                </button>
            </Link>
        </div>
    );
};

export default FloatingCart;
