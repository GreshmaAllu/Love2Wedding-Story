import React from 'react';
import { motion } from 'framer-motion';

const StoryScene = ({ title, description, imageSrc, isReversed, sceneNumber, moodColor, textColor }) => {
    return (
        <motion.div
            className={`min-h-[50vh] flex flex-col md:flex-row items-center justify-center p-4 md:p-8 ${isReversed ? 'md:flex-row-reverse' : ''} overflow-hidden relative transition-colors duration-1000`}
            style={{ backgroundColor: moodColor }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
        >
            {/* Background Overlay for smoothness */}
            <div className="absolute inset-0 bg-black/5 pointer-events-none" />

            {/* Floating Background Hearts (Subtle) */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-white/20 text-4xl pointer-events-none"
                    style={{
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        fontSize: Math.random() * 20 + 20 + 'px',
                    }}
                    animate={{
                        y: [0, -50, 0],
                        opacity: [0.1, 0.3, 0.1],
                        rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    ♥
                </motion.div>
            ))}

            {/* Text Content */}
            <motion.div
                initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-8 z-10"
                style={{ color: textColor }}
            >
                <span className="font-bold tracking-widest uppercase mb-4 opacity-70 text-sm md:text-base text-center md:text-left" style={{ color: textColor }}>
                    Chapter 0{sceneNumber}
                </span>
                <h3 className="text-4xl md:text-6xl font-serif mb-6 leading-tight drop-shadow-sm text-center md:text-left" style={{ color: textColor }}>
                    {title}
                </h3>
                <p className="text-xl md:text-2xl leading-relaxed font-light drop-shadow-sm text-center md:text-left" style={{ color: textColor }}>
                    {description}
                </p>
            </motion.div>

            {/* Image Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 p-4 relative"
            >
                <div className="relative aspect-[4/5] rounded-tl-[80px] rounded-br-[80px] overflow-hidden shadow-2xl border-2 border-[#E05D6F]/30 bg-white/5 backdrop-blur-sm">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                        {/* Replace with actual Image component later */}
                        <span className="text-center p-4">
                            {imageSrc ? (
                                <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex flex-col items-center justify-center text-gray-400/50">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image mb-2 opacity-50"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                                    <span className="font-serif italic text-lg">Scene Missing</span>
                                </div>
                            )}
                        </span>
                    </div>

                    {/* Overlay Gradient for cinematic feel */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#E05D6F]/20 to-transparent pointer-events-none mix-blend-overlay" />
                </div>

                {/* Floating Heart Element */}
                <motion.div
                    animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="absolute -top-6 -right-6 text-[#E05D6F] drop-shadow-md z-20"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </motion.div>

                {/* Secondary Small Heart */}
                <motion.div
                    animate={{ y: [0, -8, 0], scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-4 -left-4 text-[#fff] drop-shadow-md z-20 opacity-80"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default StoryScene;
