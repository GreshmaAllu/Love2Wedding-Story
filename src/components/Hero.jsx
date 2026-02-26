import React from 'react';
import { motion } from 'framer-motion';
import HeroBannerBg from '../assets/images/HeroBannerbg.jpeg';
import HeroImage from '../assets/images/Sceen5.png';

const Hero = () => {
    return (
        <section
            className="relative h-screen flex flex-col md:flex-row items-center justify-center gap-10 overflow-hidden bg-cover bg-center"
            style={{ backgroundImage: `url(${HeroBannerBg})` }}
        >
            {/* Cinematic Overlay - Warm Peach Vignette (Lightened for Dark Text) */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-white/20 z-0 mix-blend-overlay" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,218,185,0.3)_100%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[#FFDAB9]/20 mix-blend-screen pointer-events-none" />

            {/* Floating Gold Particles (Darker Gold for visibility) */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-[#D89A7B] rounded-full opacity-60 blur-[1px]"
                    style={{
                        width: Math.random() * 4 + 1 + 'px',
                        height: Math.random() * 4 + 1 + 'px',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.8, 0.2],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 2,
                    }}
                />
            ))}

            {/* Light Rays from Top Left */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-white/40 via-transparent to-transparent rotate-45 blur-3xl opacity-40" />
            </div>

            {/* Left Content - Animated Image with Gold Frame */}
            <div className="w-full md:w-1/2 h-full flex items-center md:justify-end justify-center relative z-10 p-8 md:p-0">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="relative"
                >
                    {/* Glowing Pulse Effect Behind */}
                    <motion.div
                        animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.6, 0.4] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 bg-[#E05D6F]/20 rounded-[45%_55%_60%_40%/50%_40%_60%_50%] blur-3xl transform scale-110"
                    />

                    {/* Gold Decorative Frame (Thin border) */}
                    <motion.div
                        className="absolute inset-0 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] border-[2px] border-[#D89A7B]/60 z-20 pointer-events-none"
                        animate={{
                            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 60% 30% 70% 40%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
                            rotate: [0, 2, -2, 0]
                        }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Image Container */}
                    <motion.div
                        animate={{
                            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 60% 30% 70% 40%", "40% 60% 70% 30% / 40% 50% 60% 50%"]
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="w-80 h-[28rem] md:w-[32rem] md:h-[42rem] bg-white/10 backdrop-blur-md border md:border-2 border-white/40 flex items-center justify-center shadow-2xl relative overflow-hidden"
                    >
                        {/* Actual Image - Zoomed slightly for intimacy */}
                        <img
                            src={HeroImage}
                            alt="Couple Moment"
                            className="w-full h-full object-cover object-center scale-110 opacity-95 hover:scale-125 transition-transform duration-[2s] ease-in-out"
                        />

                        {/* Sparkle Animation near hands/center */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 w-4 h-4 bg-white rounded-full blur-[2px] opacity-80"
                            animate={{ scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                        />
                    </motion.div>
                </motion.div>
            </div>

            {/* Right Content - Typography Upgrade */}
            <div className="w-full md:w-1/2 h-full flex flex-col justify-center items-center p-8 z-20 text-center md:text-center md:items-center md:pl-0">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex flex-col items-center md:items-center relative"
                >
                    {/* Rose Gold Accent Line */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1, duration: 1.5 }}
                        className="absolute -top-6 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#D89A7B] to-transparent w-full opacity-80"
                    />

                    <h1 className="font-serif text-[#2E2626] mb-4 leading-none drop-shadow-sm flex flex-col md:block items-center">
                        <span className="block text-6xl md:text-8xl tracking-tight">Karthick</span>
                        <span className="text-[#B85C74] text-7xl md:text-9xl mx-4 font-cursive relative inline-block transform hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_10px_rgba(184,92,116,0.4)]" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                            &
                            <motion.span
                                className="absolute -bottom-2 left-0 w-full h-[2px] bg-[#B85C74] blur-[1px]"
                                animate={{ opacity: [0.4, 1, 0.4], width: ["0%", "100%", "0%"] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                        </span>
                        <span className="block text-6xl md:text-8xl tracking-tight">Chitra</span>
                    </h1>

                    <div className="h-1 w-40 bg-gradient-to-r from-[#B85C74] to-[#D89A7B] mb-8 rounded-full shadow-sm mt-2 mx-auto" />

                    <p className="text-xl md:text-3xl text-[#7A4E5D] font-serif italic font-light mb-12 drop-shadow-sm max-w-xl leading-relaxed text-center tracking-wider">
                        "Two souls, one heart. <br /> A journey of love begins."
                    </p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="mt-4 flex flex-col items-center"
                    >
                        <span className="text-xs tracking-[0.5em] uppercase text-[#6E5A57] font-semibold block mb-4">Scroll to Begin</span>
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="w-6 h-10 border border-[#D89A7B] rounded-full flex justify-center p-1 backdrop-blur-sm shadow-sm"
                        >
                            <motion.div className="w-1 h-2 bg-[#D89A7B] rounded-full" />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
export default Hero;
