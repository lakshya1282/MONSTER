import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import HapticButton from "../ui/HapticButton";

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
            {/* Background Text (Parallax) */}
            <motion.div
                style={{ y: y1, opacity }}
                className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
            >
                <h1 className="text-[20vw] md:text-[25vw] font-monster text-white/5 whitespace-nowrap leading-none">
                    UNLEASH THE BEAST
                </h1>
            </motion.div>

            <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="w-24 h-1 bg-monster-green mb-6 origin-left"
                    />
                    <h2 className="text-6xl md:text-8xl mb-4 leading-none">
                        MONSTER <br />
                        <span className="text-monster-green">ENERGY</span>
                    </h2>
                    <p className="font-display text-xl text-monster-gray max-w-lg mb-10 leading-relaxed">
                        Tear into a can of the meanest energy drink on the planet.
                        It's the ideal combo of the right ingredients in the right proportion
                        to deliver the big bad buzz that only Monster can.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <HapticButton>Grab a Can</HapticButton>
                        <HapticButton variant="secondary">The Athletes</HapticButton>
                    </div>
                </motion.div>

                {/* Right Content (Product Visual - Parallax) */}
                <motion.div
                    style={{ y: y2 }}
                    className="relative flex justify-center items-center"
                >
                    {/* Glow Effect */}
                    <div className="absolute w-[120%] h-[120%] bg-monster-green/20 blur-[120px] rounded-full animate-pulse" />

                    {/* Placeholder for Product (User will upload) */}
                    <motion.div
                        animate={{
                            rotate: [0, 5, 0, -5, 0],
                            y: [0, -20, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative z-10 w-full max-w-md aspect-[3/4] bg-neutral-900 border border-white/5 rounded-3xl flex items-center justify-center backdrop-blur-3xl overflow-hidden"
                    >
                        <div className="text-monster-green/50 text-center p-8">
                            <p className="font-monster text-4xl mb-2">PRODUCT IMAGE</p>
                            <p className="font-display text-sm uppercase tracking-widest text-monster-gray">Phase 2: Product Upload</p>
                        </div>

                        {/* Dynamic Scan Line Effect */}
                        <motion.div
                            animate={{ top: ["-10%", "110%"] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 w-full h-1 bg-monster-green/20 blur-sm shadow-[0_0_15px_#95d600]"
                        />
                    </motion.div>
                </motion.div>
            </div>

            {/* Bottom Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
            >
                <span className="font-display text-[10px] uppercase tracking-widest">Scroll to explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-monster-green to-transparent" />
            </motion.div>
        </section>
    );
};

export default Hero;
