import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

const Home = () => {
    const trendingProducts = products.slice(0, 3);
    const bestSellingProducts = products.slice(3, 6);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content container">
                    <span className="hero-label fade-in">New Collection</span>
                    <h1 className="hero-title fade-in" style={{ animationDelay: '0.1s' }}>
                        The New Beauty <br /> Collection
                    </h1>
                    <p className="hero-subtitle fade-in" style={{ animationDelay: '0.2s' }}>
                        Discover our latest arrival of premium skincare and makeup essentials designed to enhance your natural beauty.
                    </p>
                    <div className="hero-actions fade-in" style={{ animationDelay: '0.3s' }}>
                        <Link to="/products" className="btn btn-primary">
                            Shop Now
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Banner */}
            <div className="features-banner container">
                <div className="feature-item">
                    <Truck size={24} />
                    <div>
                        <h4>Fast Delivery</h4>
                        <p>Delivery within 24 hours</p>
                    </div>
                </div>
                <div className="feature-item">
                    <Shield size={24} />
                    <div>
                        <h4>Secure Payment</h4>
                        <p>100% secure payment</p>
                    </div>
                </div>
                <div className="feature-item">
                    <RefreshCw size={24} />
                    <div>
                        <h4>Easy Returns</h4>
                        <p>Hassle free returns</p>
                    </div>
                </div>
            </div>

            {/* Trending Section */}
            <section className="section container">
                <div className="section-header">
                    <h2 className="section-title">Trending Now</h2>
                    <p className="section-subtitle">Our most loved products this week</p>
                </div>
                <div className="product-grid">
                    {trendingProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Promo Banner */}
            <section className="promo-banner">
                <div className="container promo-content">
                    <div className="promo-text">
                        <h2>The Beauty Collection <br /> That Makes All The Difference</h2>
                        <p>Formulated with natural ingredients for a radiant glow.</p>
                        <Link to="/products" className="btn btn-primary">Discover More</Link>
                    </div>
                    <div className="promo-image">
                        <img src="https://images.unsplash.com/photo-1571781535009-5363218b1109?w=800&q=80" alt="Beauty Products" />
                    </div>
                </div>
            </section>

            {/* Best Selling Section */}
            <section className="section container">
                <div className="section-header">
                    <h2 className="section-title">Best Selling</h2>
                    <p className="section-subtitle">Top rated by our community</p>
                </div>
                <div className="product-grid">
                    {bestSellingProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">What Our Customers Say</h2>
                        <p className="section-subtitle">Real reviews from real people</p>
                    </div>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <div className="testimonial-stars">★★★★★</div>
                            <p className="testimonial-text">
                                "Absolutely love the Hydrating Face Serum! My skin has never looked better.
                                The quality is outstanding and it's worth every penny."
                            </p>
                            <div className="testimonial-author">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" alt="Sarah M." />
                                <div>
                                    <h4>Sarah Khan</h4>
                                    <p>Verified Buyer</p>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-stars">★★★★★</div>
                            <p className="testimonial-text">
                                "The Velvet Matte Lipstick is my go-to! Long-lasting, comfortable, and the color
                                is exactly as shown. Highly recommend!"
                            </p>
                            <div className="testimonial-author">
                                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Emily R." />
                                <div>
                                    <h4>Emily R.</h4>
                                    <p>Verified Buyer</p>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-stars">★★★★★</div>
                            <p className="testimonial-text">
                                "Best hair care products I've ever used! The Argan Oil Serum transformed my dry hair
                                into silky smooth perfection."
                            </p>
                            <div className="testimonial-author">
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Michael T." />
                                <div>
                                    <h4>Hissam Ali</h4>
                                    <p>Verified Buyer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="home-about-section">
                <div className="container home-about-content">
                    <div className="home-about-image">
                        <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80" alt="About Be Bold" />
                    </div>
                    <div className="home-about-text">
                        <h2>About Be Bold</h2>
                        <p>
                            We believe that beauty should be bold, natural, and accessible to everyone.
                            Since 2020, we've been crafting premium beauty products that enhance your
                            natural radiance while respecting the environment.
                        </p>
                        <p>
                            Every product is carefully formulated with natural ingredients and backed by
                            science. Our commitment to sustainability and ethical practices remains at
                            the heart of everything we do.
                        </p>
                        <div className="home-about-stats">
                            <div className="stat-item">
                                <h3>10K+</h3>
                                <p>Happy Customers</p>
                            </div>
                            <div className="stat-item">
                                <h3>100%</h3>
                                <p>Natural Ingredients</p>
                            </div>
                            <div className="stat-item">
                                <h3>50+</h3>
                                <p>Premium Products</p>
                            </div>
                        </div>
                        <Link to="/about" className="btn btn-outline">Learn More About Us</Link>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter-section">
                <div className="container newsletter-content">
                    <h2>Subscribe to our newsletter</h2>
                    <p>Be the first to know about new collections and exclusive offers.</p>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email address" />
                        <button type="submit" className="btn btn-primary">Subscribe</button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Home;
