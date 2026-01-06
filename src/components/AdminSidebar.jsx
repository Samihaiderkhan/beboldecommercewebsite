import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Database } from 'lucide-react';
import './AdminSidebar.css';

const AdminSidebar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin/products', icon: Package, label: 'Products' },
        { path: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
        { path: '/admin/migrate', icon: Database, label: 'Migrate Products' },
    ];

    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar-header">
                <h2>Admin Panel</h2>
            </div>

            <nav className="admin-nav">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`admin-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default AdminSidebar;
