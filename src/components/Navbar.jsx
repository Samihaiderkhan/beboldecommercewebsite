import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, LogOut, Package, Heart, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const { getCartCount } = useCart();
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const userMenuRef = useRef(null);

    // Close user menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setShowUserMenu(false);
            }
        };

        if (showUserMenu) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showUserMenu]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setShowSearch(false);
            setSearchQuery('');
        }
    };

    const handleLogout = async () => {
        await logout();
        setShowUserMenu(false);
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <div className="nav-left">
                    <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <Link to="/" className="logo">
                        Be Bold
                        <span className="logo-sub">BEAUTY STORE</span>
                    </Link>
                </div>

                <div className="nav-center">
                    <Link to="/products" className="nav-link">Shop All</Link>
                    <Link to="/products?category=Makeup" className="nav-link">Makeup</Link>
                    <Link to="/products?category=Skincare" className="nav-link">Skin Care</Link>
                    <Link to="/products?category=Hair Care" className="nav-link">Hair Care</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>

                <div className="nav-right">
                    <button className="icon-btn" onClick={() => setShowSearch(!showSearch)}>
                        <Search size={20} />
                    </button>

                    {/* User Menu */}
                    <div className="user-menu-wrapper" ref={userMenuRef}>
                        <button
                            className="icon-btn"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                        >
                            <User size={20} />
                        </button>

                        {showUserMenu && (
                            <div className="user-dropdown">
                                {isAuthenticated ? (
                                    <>
                                        <div className="user-dropdown-header">
                                            <p className="user-name">{user?.displayName || user?.email}</p>
                                            <p className="user-email">{user?.email}</p>
                                        </div>
                                        <div className="user-dropdown-divider"></div>
                                        {user?.isAdmin && (
                                            <>
                                                <Link
                                                    to="/admin"
                                                    className="user-dropdown-item"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    <LayoutDashboard size={16} />
                                                    <span>Admin Dashboard</span>
                                                </Link>
                                                <div className="user-dropdown-divider"></div>
                                            </>
                                        )}
                                        <Link
                                            to="/profile"
                                            className="user-dropdown-item"
                                            onClick={() => setShowUserMenu(false)}
                                        >
                                            <User size={16} />
                                            <span>My Profile</span>
                                        </Link>
                                        <Link
                                            to="/profile?tab=orders"
                                            className="user-dropdown-item"
                                            onClick={() => setShowUserMenu(false)}
                                        >
                                            <Package size={16} />
                                            <span>My Orders</span>
                                        </Link>
                                        <Link
                                            to="/profile?tab=wishlist"
                                            className="user-dropdown-item"
                                            onClick={() => setShowUserMenu(false)}
                                        >
                                            <Heart size={16} />
                                            <span>Wishlist</span>
                                        </Link>
                                        <div className="user-dropdown-divider"></div>
                                        <button
                                            className="user-dropdown-item logout-btn"
                                            onClick={handleLogout}
                                        >
                                            <LogOut size={16} />
                                            <span>Logout</span>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            className="user-dropdown-item"
                                            onClick={() => setShowUserMenu(false)}
                                        >
                                            <User size={16} />
                                            <span>Sign In</span>
                                        </Link>
                                        <Link
                                            to="/signup"
                                            className="user-dropdown-item"
                                            onClick={() => setShowUserMenu(false)}
                                        >
                                            <User size={16} />
                                            <span>Create Account</span>
                                        </Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    <Link to="/cart" className="icon-btn cart-btn">
                        <ShoppingBag size={20} />
                        {getCartCount() > 0 && <span className="cart-count">{getCartCount()}</span>}
                    </Link>
                </div>
            </div>

            {/* Search Bar */}
            {showSearch && (
                <div className="search-bar">
                    <form onSubmit={handleSearch} className="container">
                        <input
                            type="text"
                            placeholder="Search for products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" className="search-submit-btn">Search</button>
                    </form>
                </div>
            )}

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
                <Link to="/products" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Shop All</Link>
                <Link to="/products?category=Makeup" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Makeup</Link>
                <Link to="/products?category=Skincare" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Skin Care</Link>
                <Link to="/about" className="mobile-nav-link" onClick={() => setIsOpen(false)}>About</Link>
                <Link to="/contact" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Contact</Link>

                <div className="mobile-menu-divider"></div>

                {isAuthenticated ? (
                    <>
                        {user?.isAdmin && (
                            <Link to="/admin" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                        )}
                        <Link to="/profile" className="mobile-nav-link" onClick={() => setIsOpen(false)}>My Profile</Link>
                        <Link to="/profile?tab=orders" className="mobile-nav-link" onClick={() => setIsOpen(false)}>My Orders</Link>
                        <button className="mobile-nav-link logout-btn" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Sign In</Link>
                        <Link to="/signup" className="mobile-nav-link" onClick={() => setIsOpen(false)}>Create Account</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
