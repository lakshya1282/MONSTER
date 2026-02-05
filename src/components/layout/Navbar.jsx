import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, Menu, X, Check, Globe } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import HapticButton from "../ui/HapticButton";

const Navbar = ({ setView }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const { hapticsEnabled, setHapticsEnabled, triggerHaptic } = useAppContext();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Shop", action: () => { setView("shop"); } },
        { name: "Athletes", href: "#" },
        { name: "Gaming", href: "#" },
        { name: "Music", href: "#" },
        { name: "Promos", href: "#" },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-monster-green/20" : "bg-transparent py-8"
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="cursor-pointer"
                        onClick={() => {
                            setView("home");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                    >
                        <img
                            src="/logo.png"
                            alt="Monster Energy"
                            className="h-10 md:h-14 w-auto"
                        />
                    </motion.div>

                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link, i) => (
                            <motion.button
                                key={link.name}
                                onClick={link.action || (() => { })}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="font-monster text-lg tracking-wide hover:text-monster-green transition-colors bg-transparent border-none cursor-pointer"
                                onMouseEnter={() => triggerHaptic("light")}
                            >
                                {link.name}
                            </motion.button>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <HapticButton
                            variant="ghost"
                            onClick={() => setIsSettingsOpen(true)}
                            className="text-monster-gray hover:text-white"
                        >
                            <Settings size={22} />
                        </HapticButton>

                        <HapticButton
                            variant="ghost"
                            className="lg:hidden"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </HapticButton>

                        <div className="hidden md:flex gap-4">
                            <HapticButton
                                variant="secondary"
                                className="text-sm py-2 px-4 border"
                                onClick={() => setView("shop")}
                            >
                                Shop Now
                            </HapticButton>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Settings Modal */}
            <AnimatePresence>
                {isSettingsOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-monster-black border border-monster-green/30 p-8 w-full max-w-sm relative"
                        >
                            <button
                                onClick={() => setIsSettingsOpen(false)}
                                className="absolute top-4 right-4 text-monster-gray hover:text-white"
                            >
                                <X size={24} />
                            </button>

                            <h2 className="text-3xl mb-6">Settings</h2>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-display text-lg">Haptic Feedback</h3>
                                        <p className="text-monster-gray text-xs">Vibrate on interactions (Mobile only)</p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setHapticsEnabled(!hapticsEnabled);
                                            if (!hapticsEnabled) triggerHaptic("heavy");
                                        }}
                                        className={`w-12 h-6 rounded-full transition-colors relative ${hapticsEnabled ? "bg-monster-green" : "bg-monster-gray/30"}`}
                                    >
                                        <motion.div
                                            animate={{ x: hapticsEnabled ? 24 : 4 }}
                                            className="w-4 h-4 bg-white rounded-full absolute top-1"
                                        />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between opacity-50 cursor-not-allowed">
                                    <div>
                                        <h3 className="font-display text-lg">Region</h3>
                                        <p className="text-monster-gray text-xs">India (English)</p>
                                    </div>
                                    <Globe size={20} />
                                </div>
                            </div>

                            <HapticButton
                                onClick={() => setIsSettingsOpen(false)}
                                className="w-full mt-8 py-2 text-sm"
                            >
                                Save & Close
                            </HapticButton>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[60] bg-monster-black p-8 flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-12">
                            <span className="font-monster text-2xl tracking-tighter">MONSTER ENERGY</span>
                            <HapticButton variant="ghost" onClick={() => setIsMenuOpen(false)}>
                                <X size={32} />
                            </HapticButton>
                        </div>

                        <div className="flex flex-col gap-6">
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.name}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    onClick={() => {
                                        if (link.action) link.action();
                                        setIsMenuOpen(false);
                                    }}
                                    className="font-monster text-5xl tracking-tighter hover:text-monster-green transition-colors bg-transparent border-none text-left cursor-pointer text-white"
                                >
                                    {link.name}
                                </motion.button>
                            ))}
                        </div>

                        <div className="mt-auto flex gap-4">
                            <HapticButton
                                variant="primary"
                                className="flex-1"
                                onClick={() => {
                                    setView("shop");
                                    setIsMenuOpen(false);
                                }}
                            >
                                Shop Now
                            </HapticButton>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
