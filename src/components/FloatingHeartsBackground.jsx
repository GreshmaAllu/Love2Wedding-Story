import React from 'react';
import { motion } from 'framer-motion';

const FloatingHeartsBackground = () => {
    // Generate random hearts
    const hearts = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        size: Math.random() * 20 + 10,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
    }));

    // Generate sparkles
    const sparkles = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 2,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Gradient Background - Deep Romantic Dark Theme */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2D1B2E] via-[#1A0F1A] to-[#2D1B2E] opacity-90" />

            {/* Floating Hearts */}
            {hearts.map((heart) => (
                <motion.div
                    key={`heart-${heart.id}`}
                    initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0 }}
                    animate={{
                        y: "-10vh",
                        opacity: [0, 0.3, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear",
                    }}
                    style={{
                        position: 'absolute',
                        width: heart.size,
                        height: heart.size,
                    }}
                >
                    <svg viewBox="0 0 24 24" fill="#E05D6F" className="w-full h-full opacity-30">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </motion.div>
            ))}

            {/* Sparkles */}
            {sparkles.map((sparkle) => (
                <motion.div
                    key={`sparkle-${sparkle.id}`}
                    animate={{
                        opacity: [0, 0.8, 0],
                        scale: [0, 1, 0],
                    }}
                    transition={{
                        duration: sparkle.duration,
                        repeat: Infinity,
                        delay: sparkle.delay,
                        ease: "easeInOut",
                    }}
                    style={{
                        position: 'absolute',
                        left: `${sparkle.x}%`,
                        top: `${sparkle.y}%`,
                        width: sparkle.size,
                        height: sparkle.size,
                        backgroundColor: '#FFF',
                        borderRadius: '50%',
                        boxShadow: '0 0 4px #FFF',
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingHeartsBackground;
