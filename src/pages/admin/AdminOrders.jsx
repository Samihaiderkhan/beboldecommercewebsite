import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, CheckCircle, XCircle, Clock, Package, DollarSign } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { subscribeToOrders, updateOrderStatus, deleteOrder } from '../../services/orderService';
import { useToast } from '../../context/ToastContext';
import './AdminDashboard.css';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [statusFilter, setStatusFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const { showToast } = useToast();

    useEffect(() => {
        // Subscribe to real-time order updates
        const unsubscribe = subscribeToOrders((ordersData) => {
            setOrders(ordersData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (statusFilter === 'all') {
            setFilteredOrders(orders);
        } else {
            setFilteredOrders(orders.filter(order => order.status === statusFilter));
        }
    }, [statusFilter, orders]);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            showToast(`Order status updated to ${newStatus}`, 'success');
        } catch (error) {
            console.error('Error updating order status:', error);
            showToast('Failed to update order status', 'error');
        }
    };

    const handleDeleteOrder = async (orderId) => {
        if (window.confirm('Are you sure you want to delete this order?')) {
            try {
                await deleteOrder(orderId);
                showToast('Order deleted successfully', 'success');
            } catch (error) {
                console.error('Error deleting order:', error);
                showToast('Failed to delete order', 'error');
            }
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: { color: '#FF9800', icon: Clock, label: 'Pending' },
            processing: { color: '#2196F3', icon: Package, label: 'Processing' },
            shipped: { color: '#9C27B0', icon: ShoppingCart, label: 'Shipped' },
            completed: { color: '#4CAF50', icon: CheckCircle, label: 'Completed' },
            cancelled: { color: '#f44336', icon: XCircle, label: 'Cancelled' }
        };

        const config = statusConfig[status] || statusConfig.pending;
        const Icon = config.icon;

        return (
            <span className="status-badge" style={{ backgroundColor: `${config.color}20`, color: config.color }}>
                <Icon size={14} />
                {config.label}
            </span>
        );
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return 'N/A';
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <h1>Orders Management</h1>
                    <div className="order-stats-mini">
                        <span className="stat-mini">
                            <ShoppingCart size={18} />
                            {orders.length} Total Orders
                        </span>
                    </div>
                </div>

                <div className="admin-toolbar">
                    <div className="filter-tabs">
                        <button
                            className={`filter-tab ${statusFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('all')}
                        >
                            All Orders ({orders.length})
                        </button>
                        <button
                            className={`filter-tab ${statusFilter === 'pending' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('pending')}
                        >
                            Pending ({orders.filter(o => o.status === 'pending').length})
                        </button>
                        <button
                            className={`filter-tab ${statusFilter === 'processing' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('processing')}
                        >
                            Processing ({orders.filter(o => o.status === 'processing').length})
                        </button>
                        <button
                            className={`filter-tab ${statusFilter === 'completed' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('completed')}
                        >
                            Completed ({orders.filter(o => o.status === 'completed').length})
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-skeleton">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="skeleton-order-card">
                                <div className="skeleton skeleton-text"></div>
                                <div className="skeleton skeleton-text"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="orders-grid">
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <div key={order.id} className="order-card">
                                    <div className="order-card-header">
                                        <div>
                                            <h3>Order #{order.id.slice(0, 8).toUpperCase()}</h3>
                                            <p className="order-date">{formatDate(order.createdAt)}</p>
                                        </div>
                                        {getStatusBadge(order.status)}
                                    </div>

                                    <div className="order-card-body">
                                        <div className="order-customer">
                                            <h4>Customer Information</h4>
                                            <p><strong>Name:</strong> {order.customerName || 'N/A'}</p>
                                            <p><strong>Email:</strong> {order.customerEmail || 'N/A'}</p>
                                            <p><strong>Phone:</strong> {order.customerPhone || 'N/A'}</p>
                                        </div>

                                        <div className="order-items">
                                            <h4>Order Items ({order.items?.length || 0})</h4>
                                            {order.items && order.items.length > 0 ? (
                                                <ul>
                                                    {order.items.slice(0, 3).map((item, idx) => (
                                                        <li key={idx}>
                                                            {item.name} x {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                                                        </li>
                                                    ))}
                                                    {order.items.length > 3 && (
                                                        <li className="more-items">+{order.items.length - 3} more items</li>
                                                    )}
                                                </ul>
                                            ) : (
                                                <p>No items</p>
                                            )}
                                        </div>

                                        <div className="order-total">
                                            <DollarSign size={20} />
                                            <span className="total-amount">${order.total?.toFixed(2) || '0.00'}</span>
                                        </div>
                                    </div>

                                    <div className="order-card-footer">
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            className="status-select"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="completed">Completed</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                        <button
                                            className="btn-icon btn-delete"
                                            onClick={() => handleDeleteOrder(order.id)}
                                            title="Delete order"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-results">
                                <ShoppingCart size={64} style={{ opacity: 0.3 }} />
                                <p>No orders found</p>
                                {statusFilter !== 'all' && (
                                    <button
                                        onClick={() => setStatusFilter('all')}
                                        className="btn btn-outline"
                                    >
                                        View All Orders
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminOrders;
