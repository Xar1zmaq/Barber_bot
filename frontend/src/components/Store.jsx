import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const Store = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const [selectedProduct, setSelectedProduct] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_URL}/products`);
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = products.filter(p =>
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="fade-in">
            <div style={{ position: 'relative', marginBottom: '24px' }}>
                <Search style={{ position: 'absolute', left: '16px', top: '16px', color: 'rgba(255,255,255,0.4)' }} size={20} />
                <input
                    placeholder="Search haircuts..."
                    style={{ paddingLeft: '48px' }}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
                    <Loader2 className="animate-spin" size={32} />
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <AnimatePresence>
                        {filteredProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="glass-card"
                                style={{ overflow: 'hidden', cursor: 'pointer' }}
                                onClick={() => setSelectedProduct(product)}
                            >
                                <div style={{
                                    width: '100%',
                                    aspectRatio: '1',
                                    background: `url(${product.image || 'https://via.placeholder.com/200'}) center/cover`
                                }} />
                                <div style={{ padding: '12px' }}>
                                    <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{product.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '16px' }}>${product.price}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            <AnimatePresence>
                {selectedProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.8)',
                            zIndex: 1000,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '20px'
                        }}
                        onClick={() => setSelectedProduct(null)}
                    >
                        <motion.div
                            initial={{ y: 50 }}
                            animate={{ y: 0 }}
                            className="glass-card"
                            style={{ width: '100%', maxWidth: '400px', padding: '0', overflow: 'hidden' }}
                            onClick={e => e.stopPropagation()}
                        >
                            <img src={selectedProduct.image} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                            <div style={{ padding: '24px' }}>
                                <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>{selectedProduct.name}</h2>
                                <p style={{ color: 'var(--text-dim)', marginBottom: '16px' }}>{selectedProduct.category}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--accent)' }}>${selectedProduct.price}</span>
                                    <button className="btn-primary" onClick={() => {
                                        window.Telegram?.WebApp?.showConfirm(`Confirm booking for ${selectedProduct.name}?`);
                                    }}>Book Now</button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Store;
