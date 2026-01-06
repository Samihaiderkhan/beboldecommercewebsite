import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Star, Check, Truck, Shield, RefreshCw, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products, productReviews } from '../data/products';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState('details');
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    if (!product) {
        return (
            <div className="container not-found">
                <h2>Product not found</h2>
                <Link to="/products" className="btn btn-primary">Back to Shop</Link>
            </div>
        );
    }

    const productImages = [
        product.image,
        product.image + '&sat=-20',
        product.image + '&hue=10',
        product.image + '&blur=0.5'
    ];

    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const reviews = productReviews[product.id] || [];
    const inWishlist = isInWishlist(product.id);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        alert(`Added ${quantity} ${product.name} to cart!`);
    };

    const handleBuyNow = () => {
        addToCart(product, quantity);
        window.location.href = '/cart';
    };

    const getProductFeatures = () => {
        const commonFeatures = [
            'Dermatologically tested',
            'Cruelty-free',
            'Paraben-free',
            'Suitable for all skin types'
        ];

        if (product.category === 'Skincare') {
            return [...commonFeatures, 'Hypoallergenic', 'Non-comedogenic'];
        } else if (product.category === 'Makeup') {
            return [...commonFeatures, 'Long-lasting formula', 'Highly pigmented'];
        } else if (product.category === 'Hair Care') {
            return [...commonFeatures, 'Sulfate-free', 'Color-safe'];
        }
        return commonFeatures;
    };

    const features = getProductFeatures();

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                size={16}
                fill={i < Math.floor(rating) ? "#FFD700" : "none"}
                color="#FFD700"
            />
        ));
    };

    return (
        <div className="product-detail-page container">
            <div className="breadcrumb">
                <Link to="/products">Shop</Link> / <Link to={`/products?category=${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
            </div>

            <div className="product-detail-grid">
                <div className="product-gallery">
                    <div className="main-image-wrapper">
                        <img src={productImages[selectedImage]} alt={product.name} className="main-image" />
                    </div>
                    <div className="thumbnail-gallery">
                        {productImages.map((img, index) => (
                            <div
                                key={index}
                                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                                onClick={() => setSelectedImage(index)}
                            >
                                <img src={img} alt={`${product.name} view ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="product-info-col">
                    <span className="detail-category">{product.category}</span>
                    <h1 className="detail-title">{product.name}</h1>

                    <div className="detail-rating">
                        <div className="stars">
                            {renderStars(product.rating)}
                        </div>
                        <span className="review-count">{product.rating} ({product.reviewCount} reviews)</span>
                    </div>

                    <p className="detail-price">${product.price.toFixed(2)}</p>

                    <div className="detail-description">
                        <p>{product.description}</p>
                    </div>

                    <div className="quantity-selector">
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                        <span>{quantity}</span>
                        <button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
                    </div>

                    <div className="detail-actions">
                        <button className="btn btn-primary btn-full" onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                        <button
                            className={`btn btn-outline btn-full wishlist-detail-btn ${inWishlist ? 'active' : ''}`}
                            onClick={() => toggleWishlist(product)}
                        >
                            <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                            {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>

                    <div className="quick-info">
                        <div className="info-item">
                            <Truck size={20} />
                            <span>Free shipping on orders over $50</span>
                        </div>
                        <div className="info-item">
                            <Shield size={20} />
                            <span>100% Authentic Products</span>
                        </div>
                        <div className="info-item">
                            <RefreshCw size={20} />
                            <span>Easy 30-day returns</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className="product-tabs-section">
                <div className="tabs-header">
                    <button
                        className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
                        onClick={() => setActiveTab('details')}
                    >
                        Product Details
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                        onClick={() => setActiveTab('reviews')}
                    >
                        Reviews ({product.reviewCount})
                    </button>
                </div>

                <div className="tabs-content">
                    {activeTab === 'details' && (
                        <div className="details-content">
                            <div className="detail-block">
                                <h3>About This Product</h3>
                                <p>
                                    {product.name} is a premium {product.category.toLowerCase()} product designed to deliver
                                    exceptional results. Formulated with the finest natural ingredients, this product combines
                                    luxury with effectiveness to enhance your beauty routine.
                                </p>
                            </div>

                            <div className="detail-block">
                                <h3>Key Features</h3>
                                <ul className="features-list">
                                    {features.map((feature, index) => (
                                        <li key={index}>
                                            <Check size={18} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="detail-block">
                                <h3>How to Use</h3>
                                <ol className="usage-steps">
                                    <li>Cleanse your skin/hair thoroughly before application</li>
                                    <li>Apply a small amount to the desired area</li>
                                    <li>Gently massage in circular motions until fully absorbed</li>
                                    <li>Use daily for best results</li>
                                </ol>
                            </div>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div className="reviews-content">
                            <div className="reviews-summary">
                                <div className="rating-overview">
                                    <div className="average-rating">
                                        <h2>{product.rating}</h2>
                                        <div className="stars-large">
                                            {renderStars(product.rating)}
                                        </div>
                                        <p>{product.reviewCount} reviews</p>
                                    </div>
                                </div>
                            </div>

                            <div className="reviews-list">
                                {reviews.length > 0 ? (
                                    reviews.map(review => (
                                        <div key={review.id} className="review-card">
                                            <div className="review-header">
                                                <div>
                                                    <h4>{review.author}</h4>
                                                    {review.verified && <span className="verified-badge">Verified Purchase</span>}
                                                </div>
                                                <div className="review-rating">
                                                    {renderStars(review.rating)}
                                                </div>
                                            </div>
                                            <p className="review-date">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                            <p className="review-text">{review.text}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-reviews">
                                        <p>No reviews yet. Be the first to review this product!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="related-products-section">
                    <h2 className="section-title">You May Also Like</h2>
                    <div className="related-products-grid">
                        {relatedProducts.map(relatedProduct => (
                            <ProductCard key={relatedProduct.id} product={relatedProduct} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetail;
