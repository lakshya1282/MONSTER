import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ onLoadingComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Phase 1: Fast load to 90%
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) {
                    clearInterval(timer);
                    return 90;
                }
                // Random increment between 5 and 15 for organic feel
                return prev + Math.floor(Math.random() * 10) + 5;
            });
        }, 150);

        // Safety timeout to force completion if things get stuck (optional, but good UX)
        // We'll simulate the "wait for load" by just letting it hang at 90 for a bit
        // then finishing. In a real app we'd pass a prop, but for this demo standard
        // timing works well.
        const finishTimer = setTimeout(() => {
            setProgress(100);
        }, 2500); // Wait 2.5s total before finishing

        return () => {
            clearInterval(timer);
            clearTimeout(finishTimer);
        };
    }, []);

    useEffect(() => {
        if (progress === 100) {
            setTimeout(() => {
                onLoadingComplete();
            }, 500); // smoother exit
        }
    }, [progress, onLoadingComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            <div className="w-64 md:w-96 relative">
                {/* Glitchy Text Effect Title */}
                <motion.h1
                    className="text-4xl md:text-6xl font-monster text-center mb-8 tracking-tighter"
                    animate={{
                        textShadow: [
                            "2px 0px 0px #00ff00",
                            "-2px 0px 0px #ff0000",
                            "0px 0px 0px #FFFFFF"
                        ]
                    }}
                    transition={{ repeat: Infinity, duration: 0.2 }}
                >
                    MONSTER
                </motion.h1>

                <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden relative">
                    <motion.div
                        className="absolute top-0 left-0 h-full bg-monster-green shadow-[0_0_15px_#11ff00]"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear", duration: 0.2 }}
                    />
                </div>
                <div className="flex justify-between mt-2 font-display text-xs text-monster-gray uppercase tracking-widest">
                    <span>Loading Assets</span>
                    <span>{Math.min(progress, 100)}%</span>
                </div>
            </div>
        </motion.div>
    );
};

export default Loader;
