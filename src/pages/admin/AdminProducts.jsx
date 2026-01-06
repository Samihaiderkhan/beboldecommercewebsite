import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, ArrowUpDown } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { subscribeToProducts, deleteProduct } from '../../services/productService';
import { useToast } from '../../context/ToastContext';
import './AdminDashboard.css';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
    const { showToast } = useToast();

    useEffect(() => {
        // Subscribe to real-time product updates
        const unsubscribe = subscribeToProducts((productsData) => {
            setProducts(productsData);
            setLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        let result = [...products];

        // Apply search filter
        if (searchTerm) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply sorting
        result.sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];

            if (typeof aValue === 'string') {
                return sortConfig.direction === 'asc'
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            } else {
                return sortConfig.direction === 'asc'
                    ? aValue - bValue
                    : bValue - aValue;
            }
        });

        setFilteredProducts(result);
    }, [searchTerm, products, sortConfig]);

    const handleSort = (key) => {
        setSortConfig(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    const handleDelete = async (id, productName) => {
        if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
            try {
                await deleteProduct(id);
                showToast('Product deleted successfully!', 'success');
            } catch (error) {
                console.error('Error deleting product:', error);
                showToast('Failed to delete product', 'error');
            }
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <h1>Products Management</h1>
                    <Link to="/admin/products/new" className="btn btn-primary">
                        <Plus size={20} />
                        Add New Product
                    </Link>
                </div>

                <div className="admin-toolbar">
                    <div className="search-box">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="product-count">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                    </div>
                </div>

                {loading ? (
                    <div className="loading-skeleton">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="skeleton-row">
                                <div className="skeleton skeleton-img"></div>
                                <div className="skeleton skeleton-text"></div>
                                <div className="skeleton skeleton-text"></div>
                                <div className="skeleton skeleton-text"></div>
                                <div className="skeleton skeleton-text"></div>
                                <div className="skeleton skeleton-actions"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="admin-table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th onClick={() => handleSort('name')} className="sortable">
                                        Name <ArrowUpDown size={16} />
                                    </th>
                                    <th onClick={() => handleSort('category')} className="sortable">
                                        Category <ArrowUpDown size={16} />
                                    </th>
                                    <th onClick={() => handleSort('price')} className="sortable">
                                        Price <ArrowUpDown size={16} />
                                    </th>
                                    <th onClick={() => handleSort('rating')} className="sortable">
                                        Rating <ArrowUpDown size={16} />
                                    </th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((product) => (
                                    <tr key={product.id} className="product-row">
                                        <td>
                                            <img src={product.image} alt={product.name} className="product-thumb" />
                                        </td>
                                        <td className="product-name">{product.name}</td>
                                        <td>
                                            <span className="category-badge">{product.category}</span>
                                        </td>
                                        <td className="product-price">${product.price.toFixed(2)}</td>
                                        <td>
                                            <span className="rating-badge">
                                                {product.rating} ⭐
                                            </span>
                                        </td>
                                        <td>
                                            <div className="action-buttons-table">
                                                <Link
                                                    to={`/admin/products/edit/${product.id}`}
                                                    className="btn-icon btn-edit"
                                                    title="Edit product"
                                                >
                                                    <Edit size={18} />
                                                </Link>
                                                <button
                                                    className="btn-icon btn-delete"
                                                    onClick={() => handleDelete(product.id, product.name)}
                                                    title="Delete product"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredProducts.length === 0 && (
                            <div className="no-results">
                                <p>No products found</p>
                                <Link to="/admin/products/new" className="btn btn-primary">
                                    <Plus size={20} />
                                    Add Your First Product
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminProducts;
