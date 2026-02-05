import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero from "./Hero";
import ScrollSequenceCanvas from "./ui/ScrollSequenceCanvas";
import { greenSequence, ultraSequence } from "../data/imageSequences";
import HapticButton from "./ui/HapticButton";

const HomeScrollContainer = ({ setView }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // --- Scroll Ranges ---
    // 0 - 0.12: Hero Section (Visible, interactive)
    // 0.12 - 0.5: First Sequence plays
    // 0.55 - 0.95: Second Sequence plays

    // Hero Transitions
    const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.12], ["0%", "-20%"]);
    const heroScale = useTransform(scrollYProgress, [0, 0.12], [1, 0.95]);
    // Hero interactive until it starts fading
    const heroPointerEvents = useTransform(scrollYProgress, (v) => v < 0.08 ? "auto" : "none");

    // First Sequence
    const greenOpacity = useTransform(scrollYProgress, [0.08, 0.15, 0.48, 0.55], [0, 1, 1, 0]);
    const greenProgress = useTransform(scrollYProgress, [0.12, 0.5], [0, 1]);

    // Second Sequence
    const ultraOpacity = useTransform(scrollYProgress, [0.5, 0.58, 0.92, 0.98], [0, 1, 1, 0.5]);
    const ultraProgress = useTransform(scrollYProgress, [0.55, 0.95], [0, 1]);

    // Text Overlays
    const greenTextOpacity = useTransform(scrollYProgress, [0.2, 0.3, 0.42], [0, 1, 0]);
    const greenTextY = useTransform(scrollYProgress, [0.2, 0.3], [80, 0]);

    const ultraTextOpacity = useTransform(scrollYProgress, [0.62, 0.72, 0.88], [0, 1, 0]);
    const ultraTextY = useTransform(scrollYProgress, [0.62, 0.72], [80, 0]);

    return (
        <div ref={containerRef} className="relative h-[600vh] bg-black">
            <div className="sticky top-0 w-full h-screen overflow-hidden">

                {/* Layer 1: First Sequence (BEHIND hero) */}
                <motion.div
                    style={{ opacity: greenOpacity }}
                    className="absolute inset-0 z-10 pointer-events-none"
                >
                    <ScrollSequenceCanvas images={greenSequence} progress={greenProgress} />
                </motion.div>

                {/* Layer 2: Second Sequence */}
                <motion.div
                    style={{ opacity: ultraOpacity }}
                    className="absolute inset-0 z-20 pointer-events-none"
                >
                    <ScrollSequenceCanvas images={ultraSequence} progress={ultraProgress} />
                </motion.div>

                {/* Layer 3: HERO (ON TOP for interactivity) */}
                <motion.div
                    style={{
                        opacity: heroOpacity,
                        y: heroY,
                        scale: heroScale,
                        pointerEvents: heroPointerEvents
                    }}
                    className="absolute inset-0 z-30"
                >
                    <Hero setView={setView} />
                </motion.div>

                {/* Text Overlays for Sequences */}
                <motion.div
                    style={{ opacity: greenTextOpacity, y: greenTextY }}
                    className="absolute bottom-20 left-10 md:left-20 z-40 pointer-events-auto"
                >
                    <h2 className="text-5xl md:text-8xl font-monster text-white mb-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                        ORIGINAL <span className="text-monster-green">GREEN</span>
                    </h2>
                    <p className="max-w-md font-display text-white/90 mb-6 text-lg bg-black/50 backdrop-blur-md p-4 rounded-xl border border-white/10">
                        Tear into a can of the meanest energy drink on the planet.
                    </p>
                    <HapticButton
                        onClick={() => setView("green")}
                        className="bg-monster-green text-black px-8 py-3 text-xl font-bold hover:bg-white hover:scale-105 transition-all"
                    >
                        VIEW PRODUCT
                    </HapticButton>
                </motion.div>

                <motion.div
                    style={{ opacity: ultraTextOpacity, y: ultraTextY }}
                    className="absolute bottom-20 right-10 md:right-20 z-40 pointer-events-auto text-right"
                >
                    <h2 className="text-5xl md:text-8xl font-monster text-white mb-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                        ZERO SUGAR <span className="text-white/70">ULTRA</span>
                    </h2>
                    <p className="max-w-md ml-auto font-display text-white/90 mb-6 text-lg bg-black/50 backdrop-blur-md p-4 rounded-xl border border-white/10">
                        A little less sweet, lighter-tasting, full Monster energy.
                    </p>
                    <HapticButton
                        onClick={() => setView("ultra")}
                        className="bg-white text-black px-8 py-3 text-xl font-bold hover:bg-neutral-200 hover:scale-105 transition-all"
                    >
                        VIEW ULTRA
                    </HapticButton>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none text-white/60 flex flex-col items-center gap-2"
                >
                    <span className="text-xs uppercase tracking-widest font-display">Scroll</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 animate-bounce">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                </motion.div>

            </div>
        </div>
    );
};

export default HomeScrollContainer;
