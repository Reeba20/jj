"use client";
import React, { useEffect, useState } from 'react';
import './FloatingHearts.css';

const FloatingHearts = () => {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        const createHeart = () => {
            return {
                id: Math.random(),
                left: Math.random() * 100, // Random horizontal position
                animationDuration: Math.random() * 10 + 5 + 's', // Random speed between 5-15s
                delay: Math.random() * 5 + 's', // Random delay
                scale: Math.random() * 0.5 + 0.5 // Random size
            };
        };

        // Initialize with some hearts
        const initialHearts = Array.from({ length: 15 }).map(createHeart);
        setHearts(initialHearts);

    }, []);

    return (
        <div className="floating-hearts-container">
            {hearts.map(heart => (
                <div
                    key={heart.id}
                    className="heart"
                    style={{
                        left: `${heart.left}%`,
                        animationDuration: heart.animationDuration,
                        animationDelay: heart.delay,
                        transform: `scale(${heart.scale})`
                    }}
                >
                    ❤️
                </div>
            ))}
        </div>
    );
};

export default FloatingHearts;
