import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { getProduct, addProduct, updateProduct } from '../../services/productService';
import { useToast } from '../../context/ToastContext';
import './AdminDashboard.css';

const AdminProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;
    const { showToast } = useToast();

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Makeup',
        description: '',
        image: '',
        rating: 5,
        reviewCount: 0
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        if (isEdit) {
            fetchProduct();
        }
    }, [id]);

    useEffect(() => {
        // Update image preview when image URL changes
        if (formData.image) {
            setImagePreview(formData.image);
        }
    }, [formData.image]);

    const fetchProduct = async () => {
        try {
            const product = await getProduct(id);
            if (product) {
                setFormData(product);
            } else {
                showToast('Product not found', 'error');
                navigate('/admin/products');
            }
        } catch (error) {
            console.error('Error fetching product:', error);
            showToast('Failed to load product', 'error');
            navigate('/admin/products');
        }
    };

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isEdit) {
                await updateProduct(id, formData);
                showToast('Product updated successfully!', 'success');
            } else {
                await addProduct(formData);
                showToast('Product added successfully!', 'success');
            }
            navigate('/admin/products');
        } catch (error) {
            console.error('Error saving product:', error);
            setError('Failed to save product. Please try again.');
            showToast('Failed to save product', 'error');
            setLoading(false);
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <button onClick={() => navigate('/admin/products')} className="btn-back">
                        <ArrowLeft size={20} />
                        Back to Products
                    </button>
                    <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
                </div>

                {error && <div className="error-banner">{error}</div>}

                <div className="form-container">
                    <form onSubmit={handleSubmit} className="admin-form">
                        <div className="form-with-preview">
                            <div className="form-fields">
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label htmlFor="name">Product Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter product name"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="category">Category *</label>
                                        <select
                                            id="category"
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="Makeup">Makeup</option>
                                            <option value="Skincare">Skincare</option>
                                            <option value="Hair Care">Hair Care</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="price">Price ($) *</label>
                                        <input
                                            type="number"
                                            id="price"
                                            name="price"
                                            step="0.01"
                                            min="0"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="rating">Rating (1-5) *</label>
                                        <input
                                            type="number"
                                            id="rating"
                                            name="rating"
                                            step="0.1"
                                            min="1"
                                            max="5"
                                            value={formData.rating}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="image">Image URL *</label>
                                    <input
                                        type="url"
                                        id="image"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleChange}
                                        placeholder="https://example.com/image.jpg"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="description">Description *</label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="5"
                                        placeholder="Enter product description"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Image Preview */}
                            <div className="image-preview-section">
                                <h3>Preview</h3>
                                <div className="image-preview-box">
                                    {imagePreview ? (
                                        <img
                                            src={imagePreview}
                                            alt="Product preview"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.nextSibling.style.display = 'flex';
                                            }}
                                        />
                                    ) : null}
                                    <div className="image-placeholder" style={{ display: imagePreview ? 'none' : 'flex' }}>
                                        <ImageIcon size={48} />
                                        <p>Image preview will appear here</p>
                                    </div>
                                </div>
                                {formData.name && (
                                    <div className="product-preview-info">
                                        <h4>{formData.name}</h4>
                                        <p className="preview-category">{formData.category}</p>
                                        <p className="preview-price">${formData.price || '0.00'}</p>
                                        <p className="preview-rating">⭐ {formData.rating}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="button" onClick={() => navigate('/admin/products')} className="btn btn-outline">
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                <Save size={20} />
                                {loading ? 'Saving...' : (isEdit ? 'Update Product' : 'Add Product')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminProductForm;
