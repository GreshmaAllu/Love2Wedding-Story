import React from 'react';
import { motion } from 'framer-motion';

const SisterMessage = () => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-[#F48266] p-8 relative overflow-hidden transition-colors duration-500">
            {/* Decorative background elements could go here */}

            <div className="max-w-2xl text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-serif text-white mb-8 drop-shadow-md">A Note from the Sister</h2>
                    <p className="text-xl md:text-2xl text-white/90 italic leading-relaxed drop-shadow-sm">
                        “From watching you grow… to watching you find your forever… this is the happiest chapter I get to witness.
                        Chitra, welcome to the family. Karthick, I've never seen you smile like this.”
                    </p>
                    <div className="mt-8 text-white">
                        With Love, <br />
                        <span className="font-serif text-lg">Your Sister</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SisterMessage;
