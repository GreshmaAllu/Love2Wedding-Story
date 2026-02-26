import React from 'react';
import { motion } from 'framer-motion';
import LastSectionBg from '../assets/images/Lastsectionbg.png';

const FutureWishes = () => {
    return (
        <section
            className="min-h-[60vh] flex flex-col items-center justify-center text-white p-8 text-center relative z-10 overflow-hidden"
            style={{
                backgroundImage: `url(${LastSectionBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/40" />

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-6xl font-serif mb-6 drop-shadow-md">Forever Begins Now</h2>
                <p className="text-lg md:text-2xl font-light opacity-95 max-w-xl mx-auto drop-shadow-sm">
                    May your journey together be filled with endless laughter, deep understanding, and a love that grows stronger every single day.
                </p>
            </motion.div>
        </section>
    );
};

export default FutureWishes;
