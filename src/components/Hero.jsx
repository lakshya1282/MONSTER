import React, { useState } from "react";
import VideoBackground from "./VideoBackground";
import Overlay from "./Overlay";
import { products } from "../data/products";

const Hero = ({ setView }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1); // 1 = right, -1 = left

    const handlePrev = () => {
        setDirection(-1);
        setActiveIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setDirection(1);
        setActiveIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sans">
            {/* Video Background Layer */}
            <VideoBackground activeProduct={products[activeIndex]} direction={direction} />

            {/* UI Overlay Layer */}
            <Overlay
                products={products}
                activeIndex={activeIndex}
                onPrev={handlePrev}
                onNext={handleNext}
                setView={setView}
            />
        </div>
    );
};

export default Hero;
