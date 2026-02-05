import React from "react";
import { useAppContext } from "../../context/AppContext";
import { motion } from "framer-motion";

const HapticButton = ({
    children,
    onClick,
    className = "",
    variant = "primary",
    hapticType = "medium",
    ...props
}) => {
    const { triggerHaptic } = useAppContext();

    const handleClick = (e) => {
        triggerHaptic(hapticType);
        if (onClick) onClick(e);
    };

    const variants = {
        primary: "bg-monster-green text-black hover:bg-white transition-colors duration-300 px-6 py-3 font-monster text-xl uppercase tracking-wider",
        secondary: "border-2 border-monster-green text-monster-green hover:bg-monster-green hover:text-black transition-all duration-300 px-6 py-3 font-monster text-xl uppercase tracking-wider",
        ghost: "text-white hover:text-monster-green transition-colors duration-300 p-2",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ y: -2 }}
            onClick={handleClick}
            className={`relative overflow-hidden cursor-pointer ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default HapticButton;
