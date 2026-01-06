import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <h3 className="footer-logo">Be Bold</h3>
                    <p className="footer-tagline">Beauty without compromise.</p>
                    <div className="social-icons">
                        <a href="#" className="social-icon"><Instagram size={18} /></a>
                        <a href="https://www.instagram.com/samihaider66/" className="social-icon"><Twitter size={18} /></a>
                        <a href="https://www.facebook.com/sami.ullah.sami.442522/" className="social-icon"><Facebook size={18} /></a>
                    </div>
                </div>

                <div className="footer-links-group">
                    <h4>Shop</h4>
                    <ul>
                        <li><a href="#">All Products</a></li>
                        <li><a href="#">Best Sellers</a></li>
                        <li><a href="#">New Arrivals</a></li>
                        <li><a href="#">Gift Cards</a></li>
                    </ul>
                </div>

                <div className="footer-links-group">
                    <h4>About</h4>
                    <ul>
                        <li><a href="#">Our Story</a></li>
                        <li><a href="#">Ingredients</a></li>
                        <li><a href="#">Sustainability</a></li>
                        <li><a href="#">Careers</a></li>
                    </ul>
                </div>

                <div className="footer-links-group">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>

                <div className="footer-newsletter">
                    <h4>Stay in the loop</h4>
                    <p>Subscribe for exclusive offers and beauty tips.</p>
                    <form className="footer-form">
                        <input type="email" placeholder="Your email address" />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2024 Be Bold Beauty Store. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
