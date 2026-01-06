import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, Users, Plus, TrendingUp, DollarSign } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { subscribeToProductStats } from '../../services/productService';
import { subscribeToOrderStats } from '../../services/orderService';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        categories: {},
        totalOrders: 0,
        pendingOrders: 0,
        totalRevenue: 0,
        totalUsers: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Subscribe to real-time product stats
        const unsubscribeProducts = subscribeToProductStats((statsData) => {
            setStats(prev => ({
                ...prev,
                totalProducts: statsData.totalProducts,
                categories: statsData.categories
            }));
        });

        // Subscribe to real-time order stats
        const unsubscribeOrders = subscribeToOrderStats((orderStatsData) => {
            setStats(prev => ({
                ...prev,
                totalOrders: orderStatsData.totalOrders,
                pendingOrders: orderStatsData.pendingOrders,
                totalRevenue: orderStatsData.totalRevenue
            }));
            setLoading(false);
        });

        // Cleanup subscriptions on unmount
        return () => {
            unsubscribeProducts();
            unsubscribeOrders();
        };
    }, []);

    const statCards = [
        {
            icon: Package,
            label: 'Total Products',
            value: stats.totalProducts,
            color: '#4CAF50',
            trend: null
        },
        {
            icon: ShoppingCart,
            label: 'Total Orders',
            value: stats.totalOrders,
            color: '#2196F3',
            trend: stats.pendingOrders > 0 ? `${stats.pendingOrders} pending` : null
        },
        {
            icon: DollarSign,
            label: 'Total Revenue',
            value: `$${stats.totalRevenue.toFixed(2)}`,
            color: '#FF9800',
            trend: null
        },
    ];

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p className="dashboard-subtitle">Welcome back! Here's what's happening.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-skeleton">
                        <div className="skeleton-stats">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="skeleton skeleton-card"></div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="stats-grid">
                            {statCards.map((stat, index) => (
                                <div key={index} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                                        <stat.icon size={32} />
                                    </div>
                                    <div className="stat-info">
                                        <p className="stat-label">{stat.label}</p>
                                        <h3 className="stat-value">{stat.value}</h3>
                                        {stat.trend && (
                                            <span className="stat-trend positive">
                                                <TrendingUp size={14} />
                                                {stat.trend} from last month
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Category Breakdown */}
                        {Object.keys(stats.categories).length > 0 && (
                            <div className="category-breakdown">
                                <h2>Products by Category</h2>
                                <div className="category-grid">
                                    {Object.entries(stats.categories).map(([category, count]) => (
                                        <div key={category} className="category-card">
                                            <div className="category-info">
                                                <h4>{category}</h4>
                                                <p className="category-count">{count} products</p>
                                            </div>
                                            <div className="category-bar">
                                                <div
                                                    className="category-bar-fill"
                                                    style={{
                                                        width: `${(count / stats.totalProducts) * 100}%`
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="quick-actions">
                            <h2>Quick Actions</h2>
                            <div className="action-buttons">
                                <Link to="/admin/products/new" className="action-btn">
                                    <Plus size={20} />
                                    <span>Add New Product</span>
                                </Link>
                                <Link to="/admin/products" className="action-btn">
                                    <Package size={20} />
                                    <span>Manage Products</span>
                                </Link>
                                <Link to="/admin/orders" className="action-btn">
                                    <ShoppingCart size={20} />
                                    <span>View Orders</span>
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
