import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Upload, CheckCircle } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const AddProduct = ({ onAdded }) => {
    const [form, setForm] = useState({ name: '', price: '', category: '', image: '' });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(`${API_URL}/products`, form);
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onAdded();
            }, 2000);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px' }}>
                <CheckCircle size={64} color="#2ecc71" />
                <h2 style={{ fontSize: '20px' }}>Product Added!</h2>
            </div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="fade-in">
            <h2 style={{ marginBottom: '24px', fontSize: '20px' }}>Add New Product</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-dim)' }}>Product Name</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Silk Dress" />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-dim)' }}>Price ($)</label>
                    <input required type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="0.00" />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-dim)' }}>Category</label>
                    <input required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="e.g. Summer Collection" />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-dim)' }}>Image URL</label>
                    <input required value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
                </div>

                <button type="submit" disabled={loading} className="btn-primary" style={{ marginTop: '10px' }}>
                    {loading ? 'Adding...' : 'Save Product'}
                </button>
            </form>
        </motion.div>
    );
};

export default AddProduct;
