import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const inWishlist = isInWishlist(product.id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    const handleWishlistToggle = (e) => {
        e.preventDefault();
        toggleWishlist(product);
    };

    return (
        <div className="product-card">
            <div className="product-image-wrapper">
                <Link to={`/products/${product.id}`}>
                    <img src={product.image} alt={product.name} className="product-image" />
                </Link>
                <button
                    className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
                    onClick={handleWishlistToggle}
                    aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                </button>
                <button className="quick-add-btn" onClick={handleAddToCart}>
                    <ShoppingBag size={18} />
                </button>
            </div>

            <div className="product-details">
                <span className="product-category">{product.category}</span>
                <Link to={`/products/${product.id}`}>
                    <h3 className="product-title">{product.name}</h3>
                </Link>
                <div className="product-rating">
                    ★★★★★ <span className="review-count">(24)</span>
                </div>
                <p className="product-price">${product.price.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default ProductCard;
