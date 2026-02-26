import React from 'react';
import { motion } from 'framer-motion';
import SecondSectionBg from '../assets/images/Secondsectionbg.png';

const StoryIntro = () => {
    return (
        <section
            className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center relative z-10 transition-colors duration-500 bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${SecondSectionBg})` }}
        >
            {/* Dark Overlay for text readability */}
            <div className="absolute inset-0 bg-black/40 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="relative z-10"
            >
                <h2 className="text-3xl md:text-5xl font-serif text-white mb-8 drop-shadow-md leading-relaxed max-w-4xl mx-auto">
                    Want to know how this beautiful journey began?
                </h2>
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#FFF", color: "#5D2E36" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 border-2 border-white text-white rounded-full text-lg uppercase tracking-widest transition-all duration-300 backdrop-blur-sm hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                    onClick={() => {
                        const nextSection = document.getElementById('story-start');
                        if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    Start Their Story
                </motion.button>
            </motion.div>
        </section>
    );
};

export default StoryIntro;
