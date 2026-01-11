import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Star, Scissors } from 'lucide-react';

const BARBERS = [
    { id: 1, name: 'Alex Johnson', rating: 4.9, specialty: 'Classic Cuts', image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop' },
    { id: 2, name: 'Michael Smith', rating: 4.8, specialty: 'Modern Fade', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
    { id: 3, name: 'David Wilson', rating: 5.0, specialty: 'Beard Grooming', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop' },
];

const Barbers = () => {
    return (
        <div className="fade-in">
            <h2 style={{ marginBottom: '24px', fontSize: '20px' }}>Our Barbers</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {BARBERS.map((barber) => (
                    <motion.div
                        key={barber.id}
                        whileHover={{ scale: 1.02 }}
                        className="glass-card"
                        style={{ display: 'flex', padding: '16px', alignItems: 'center', gap: '16px' }}
                    >
                        <img
                            src={barber.image}
                            alt={barber.name}
                            style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '16px', fontWeight: '600' }}>{barber.name}</h3>
                            <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>{barber.specialty}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Star size={16} color="#f1c40f" fill="#f1c40f" />
                            <span style={{ fontWeight: '600' }}>{barber.rating}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Barbers;
