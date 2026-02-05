import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useAppContext } from "../../context/AppContext";

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const { triggerHaptic } = useAppContext();

    useEffect(() => {
        const toggleVisibility = () => {
            const scrolled = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrolled / height) * 100;

            setScrollProgress(progress);
            setIsVisible(scrolled > 300);
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        triggerHaptic("heavy");
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-[80] w-14 h-14 bg-black border border-monster-green flex items-center justify-center rounded-full group overflow-hidden"
                >
                    {/* Progress Circle Layer */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                        <svg className="w-12 h-12 transform -rotate-90">
                            <circle
                                cx="24"
                                cy="24"
                                r="22"
                                stroke="currentColor"
                                strokeWidth="2"
                                fill="transparent"
                                className="text-monster-green"
                                strokeDasharray={140}
                                strokeDashoffset={140 - (140 * scrollProgress) / 100}
                            />
                        </svg>
                    </div>

                    <ChevronUp
                        className="text-monster-green group-hover:scale-120 transition-transform duration-300 relative z-10"
                        size={28}
                    />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
