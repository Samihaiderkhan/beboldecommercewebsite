import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="cart-page container">
                <h1 className="page-title">Shopping Cart</h1>
                <div className="empty-cart">
                    <p>Your cart is empty</p>
                    <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <h1 className="page-title">Shopping Cart</h1>

            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} className="cart-item-image" />

                            <div className="cart-item-details">
                                <Link to={`/products/${item.id}`}>
                                    <h3>{item.name}</h3>
                                </Link>
                                <p className="cart-item-category">{item.category}</p>
                                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                            </div>

                            <div className="cart-item-quantity">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                    <Minus size={16} />
                                </button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                    <Plus size={16} />
                                </button>
                            </div>

                            <div className="cart-item-total">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>

                            <button
                                className="cart-item-remove"
                                onClick={() => removeFromCart(item.id)}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>

                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${getCartTotal().toFixed(2)}</span>
                    </div>

                    <Link to="/checkout" className="btn btn-primary btn-full">Proceed to Checkout</Link>
                    <Link to="/products" className="continue-shopping">Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
