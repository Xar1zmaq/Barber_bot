import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingBag, PlusCircle, Search } from 'lucide-react';
import Store from './components/Store';
import AddProduct from './components/AddProduct';
import Barbers from './components/Barbers';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function App() {
  const [activeTab, setActiveTab] = useState('shop');

  useEffect(() => {
    // Initialize Telegram WebApp
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  }, []);

  return (
    <div className="app-container">
      <header style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700' }}>Barber Shop</h1>
      </header>

      <main style={{ flex: 1, padding: '20px', paddingBottom: '100px', overflowY: 'auto' }}>
        {activeTab === 'shop' ? <Store /> : activeTab === 'barbers' ? <Barbers /> : <AddProduct onAdded={() => setActiveTab('shop')} />}
      </main>

      <nav style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        right: '20px',
        height: '70px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '0 10px'
      }} className="glass-card">
        <button
          onClick={() => setActiveTab('shop')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'shop' ? 'var(--accent)' : 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer'
          }}
        >
          <ShoppingBag size={24} color={activeTab === 'shop' ? '#ff4757' : '#fff'} />
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Services</span>
        </button>

        <button
          onClick={() => setActiveTab('barbers')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'barbers' ? 'var(--accent)' : 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer'
          }}
        >
          <Search size={24} color={activeTab === 'barbers' ? '#ff4757' : '#fff'} />
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Barbers</span>
        </button>

        <button
          onClick={() => setActiveTab('add')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'add' ? 'var(--accent)' : 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer'
          }}
        >
          <PlusCircle size={24} color={activeTab === 'add' ? '#ff4757' : '#fff'} />
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Add</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
