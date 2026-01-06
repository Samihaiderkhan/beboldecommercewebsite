import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './ProductList.css';

const ProductList = () => {
    const [searchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    const [filter, setFilter] = useState(categoryParam || 'All');
    const [priceRange, setPriceRange] = useState([0, 200]);
    const [sortBy, setSortBy] = useState('featured');
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        if (categoryParam) {
            setFilter(categoryParam);
        }
    }, [categoryParam]);

    const categories = ['All', ...new Set(products.map(p => p.category))];

    // Apply filters
    let filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    // Apply search filter
    if (searchParam) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchParam.toLowerCase()) ||
            p.description.toLowerCase().includes(searchParam.toLowerCase()) ||
            p.category.toLowerCase().includes(searchParam.toLowerCase())
        );
    }

    // Apply price filter
    filteredProducts = filteredProducts.filter(p =>
        p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Apply sorting
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'name-az':
                return a.name.localeCompare(b.name);
            case 'name-za':
                return b.name.localeCompare(a.name);
            case 'featured':
            default:
                return 0;
        }
    });

    const handlePriceChange = (e, index) => {
        const newRange = [...priceRange];
        newRange[index] = parseInt(e.target.value);
        setPriceRange(newRange);
    };

    return (
        <div className="product-list-page container">
            <div className="page-header">
                <h1 className="page-title">
                    {searchParam ? `Search Results for "${searchParam}"` : filter === 'All' ? 'Shop All' : filter}
                </h1>
                <p className="page-breadcrumb">Home / Shop</p>
            </div>

            <div className="shop-layout">
                {/* Filters Sidebar */}
                <aside className={`filters-sidebar ${showFilters ? 'show-mobile' : ''}`}>
                    <div className="filter-header">
                        <h3 className="filter-title">Filters</h3>
                        <button className="close-filters" onClick={() => setShowFilters(false)}>✕</button>
                    </div>

                    {/* Category Filter */}
                    <div className="filter-section">
                        <h4>Categories</h4>
                        <ul className="category-list">
                            {categories.map(category => (
                                <li key={category}>
                                    <button
                                        className={`category-btn ${filter === category ? 'active' : ''}`}
                                        onClick={() => setFilter(category)}
                                    >
                                        {category}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Price Range Filter */}
                    <div className="filter-section">
                        <h4>Price Range</h4>
                        <div className="price-range">
                            <div className="price-inputs">
                                <input
                                    type="number"
                                    value={priceRange[0]}
                                    onChange={(e) => handlePriceChange(e, 0)}
                                    min="0"
                                    max={priceRange[1]}
                                />
                                <span>to</span>
                                <input
                                    type="number"
                                    value={priceRange[1]}
                                    onChange={(e) => handlePriceChange(e, 1)}
                                    min={priceRange[0]}
                                    max="200"
                                />
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="200"
                                value={priceRange[1]}
                                onChange={(e) => handlePriceChange(e, 1)}
                                className="price-slider"
                            />
                            <div className="price-labels">
                                <span>${priceRange[0]}</span>
                                <span>${priceRange[1]}</span>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Products Grid */}
                <main className="product-grid-container">
                    <div className="products-header">
                        <div className="results-count">
                            Showing {sortedProducts.length} result{sortedProducts.length !== 1 ? 's' : ''}
                        </div>

                        <div className="products-controls">
                            <button className="mobile-filter-btn" onClick={() => setShowFilters(true)}>
                                <SlidersHorizontal size={18} />
                                Filters
                            </button>

                            <select
                                className="sort-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="name-az">Name: A to Z</option>
                                <option value="name-za">Name: Z to A</option>
                            </select>
                        </div>
                    </div>

                    <div className="product-grid">
                        {sortedProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {sortedProducts.length === 0 && (
                        <div className="no-results">
                            <p>No products found{searchParam ? ` for "${searchParam}"` : ' matching your filters'}.</p>
                            <button className="btn btn-primary" onClick={() => {
                                setFilter('All');
                                setPriceRange([0, 200]);
                            }}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default ProductList;
