import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="relative w-full py-12 overflow-hidden bg-gradient-to-r from-[#ffe4e1] via-[#fff0e6] to-[#ffdab9]">
            {/* Subtle Grain/Noise Texture Overlay (Optional, using CSS pattern for now if needed, or just clean) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            {/* Top Border - Thin Rose Gold Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D89A7B] to-transparent opacity-80" />

            {/* Content Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex items-center gap-3"
                >
                    <span className="font-serif text-[#7A4E5D] text-lg md:text-xl tracking-wide drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" style={{ fontFamily: '"Playfair Display", serif' }}>
                        Crafted by Little Angel & Cute Angel
                    </span>

                    {/* Beating Heart Icon */}
                    <motion.svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="#B85C74"
                        stroke="#B85C74"
                        strokeWidth="1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="drop-shadow-[0_0_5px_rgba(184,92,116,0.6)]"
                    >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </motion.svg>
                </motion.div>

                {/* Optional subtle glow below text */}
                <div className="w-1/3 h-1 bg-[#D89A7B] rounded-full blur-xl opacity-30 mt-2" />
            </div>
        </footer>
    );
};

export default Footer;
