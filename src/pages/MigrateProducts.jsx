import React, { useState } from 'react';
import { products } from '../data/products';
import { migrateProductsToFirestore } from '../services/productService';

const MigrateProducts = () => {
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handleMigration = async () => {
        setLoading(true);
        setStatus('Migrating products to Firebase...');

        try {
            await migrateProductsToFirestore(products);
            setStatus(`Successfully migrated ${products.length} products to Firebase!`);
        } catch (error) {
            console.error('Migration error:', error);
            setStatus(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
            <h1>Product Migration Tool</h1>
            <p>This tool will migrate {products.length} products from local data to Firebase.</p>

            <button
                onClick={handleMigration}
                disabled={loading}
                style={{
                    padding: '1rem 2rem',
                    fontSize: '1rem',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    marginTop: '1rem'
                }}
            >
                {loading ? 'Migrating...' : 'Migrate Products'}
            </button>

            {status && (
                <div style={{
                    marginTop: '2rem',
                    padding: '1rem',
                    backgroundColor: status.includes('Error') ? '#ffebee' : '#e8f5e9',
                    borderRadius: '8px',
                    color: status.includes('Error') ? '#c62828' : '#2e7d32'
                }}>
                    {status}
                </div>
            )}

            <div style={{ marginTop: '2rem' }}>
                <h3>Products to migrate:</h3>
                <ul style={{ fontSize: '0.9rem', color: '#666' }}>
                    {products.map(p => (
                        <li key={p.id}>{p.name} - ${p.price}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default MigrateProducts;
