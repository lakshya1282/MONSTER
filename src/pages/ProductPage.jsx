import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { getProduct } from "../data/productDetails";
import HapticButton from "../components/ui/HapticButton";
import { ArrowLeft, ChevronDown, Zap, Flame, Award, AlertTriangle } from "lucide-react";

// Spring config for premium smooth animations
const spring = { damping: 30, stiffness: 100, mass: 1 };

// Stagger animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", damping: 20, stiffness: 100 }
    }
};

const ProductPage = ({ type, setView }) => {
    const product = getProduct(type);
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Parallax transforms
    const heroY = useSpring(useTransform(scrollYProgress, [0, 0.3], [0, -150]), spring);
    const heroScale = useSpring(useTransform(scrollYProgress, [0, 0.3], [1, 1.15]), spring);
    const heroRotate = useSpring(useTransform(scrollYProgress, [0, 0.3], [0, 8]), spring);
    const textY = useSpring(useTransform(scrollYProgress, [0, 0.2], [0, 100]), spring);

    return (
        <div ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden">

            {/* ============================================= */}
            {/* SECTION 1: HERO - ASYMMETRIC BRUTALIST */}
            {/* ============================================= */}
            <section className="relative h-screen overflow-hidden">
                {/* Full-screen background image with translucent effect */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src={product.heroImage}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    {/* Dark overlay for readability */}
                    <div className="absolute inset-0 bg-black/50" />
                    {/* Color tint overlay */}
                    <div
                        className="absolute inset-0 opacity-30 mix-blend-overlay"
                        style={{ background: `linear-gradient(135deg, ${product.color}66 0%, transparent 50%, ${product.color}33 100%)` }}
                    />
                    {/* Vignette effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                </motion.div>

                {/* Massive typography BEHIND the can */}
                <motion.div
                    style={{ y: textY }}
                    className="absolute inset-0 flex items-center justify-start pl-4 md:pl-16 z-10"
                >
                    <div className="max-w-[90vw]">
                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xs md:text-sm uppercase tracking-[0.5em] mb-4 font-display"
                            style={{ color: product.color }}
                        >
                            {product.subtitle}
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, x: -100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, type: "spring", damping: 20 }}
                            className="text-[15vw] md:text-[12vw] font-monster leading-[0.85] tracking-tighter"
                            style={{
                                color: product.color,
                                textShadow: `0 0 100px ${product.color}44`
                            }}
                        >
                            {product.name.split(" ")[0]}
                            <br />
                            <span className="text-white/20">{product.name.split(" ").slice(1).join(" ")}</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="mt-6 text-lg md:text-2xl font-monster tracking-widest text-white/60"
                        >
                            {product.tagline}
                        </motion.p>
                    </div>
                </motion.div>

                {/* Back button - moved to right side */}
                <motion.button
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setView("home")}
                    className="absolute top-8 right-8 z-50 flex items-center gap-2 text-white/60 hover:text-white transition-colors font-ui text-sm uppercase tracking-widest"
                >
                    <ArrowLeft size={20} />
                    Back
                </motion.button>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-white/40"
                >
                    <span className="text-xs uppercase tracking-[0.2em] font-ui">Explore</span>
                    <ChevronDown className="animate-bounce" size={24} />
                </motion.div>
            </section>

            {/* ============================================= */}
            {/* SECTION 2: ABOUT / STORY */}
            {/* ============================================= */}
            <motion.section
                className="relative py-32 px-6 md:px-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <div className="max-w-6xl mx-auto">
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2
                            className="text-5xl md:text-8xl font-monster tracking-tighter mb-8"
                            style={{ color: product.color }}
                        >
                            THE LEGEND
                        </h2>
                        <p className="text-xl md:text-2xl font-display text-white/80 leading-relaxed max-w-3xl">
                            {product.description}
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <blockquote
                            className="text-2xl md:text-4xl font-monster italic text-white/40 border-l-4 pl-8"
                            style={{ borderColor: product.color }}
                        >
                            "{product.story}"
                        </blockquote>
                    </motion.div>
                </div>
            </motion.section>

            {/* ============================================= */}
            {/* SECTION 3: ENERGY BLEND */}
            {/* ============================================= */}
            <motion.section
                className="relative py-32 px-6 md:px-16 bg-neutral-950"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                {/* Decorative glow */}
                <div
                    className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
                    style={{ background: `linear-gradient(to left, ${product.color}, transparent)` }}
                />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div variants={itemVariants} className="flex items-center gap-4 mb-16">
                        <Zap size={48} style={{ color: product.color }} />
                        <h2 className="text-5xl md:text-7xl font-monster tracking-tighter text-white">
                            ENERGY BLEND
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                        {product.energyBlend.map((ingredient, index) => (
                            <motion.div
                                key={ingredient.name}
                                variants={itemVariants}
                                whileHover={{ scale: 1.02, y: -5 }}
                                className="relative p-6 md:p-8 bg-black border-2 border-white/10 hover:border-white/30 transition-all group"
                                style={{ borderRadius: 0 }} // Sharp corners
                            >
                                <div
                                    className="absolute top-0 left-0 h-1 w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                                    style={{ background: product.color }}
                                />
                                <p className="text-3xl md:text-5xl font-monster mb-2" style={{ color: product.color }}>
                                    {ingredient.amount}
                                </p>
                                <h3 className="text-lg md:text-xl font-monster text-white mb-2 uppercase tracking-wider">
                                    {ingredient.name}
                                </h3>
                                <p className="text-sm font-display text-white/50">
                                    {ingredient.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ============================================= */}
            {/* SECTION 4: FLAVOR PROFILE */}
            {/* ============================================= */}
            <motion.section
                className="relative py-32 px-6 md:px-16 overflow-hidden"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                {/* Giant background text */}
                <div
                    className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none"
                >
                    <span
                        className="text-[40vw] font-monster uppercase tracking-tighter"
                        style={{ color: product.color }}
                    >
                        TASTE
                    </span>
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div variants={itemVariants} className="flex items-center gap-4 mb-16">
                        <Flame size={48} style={{ color: product.color }} />
                        <h2 className="text-5xl md:text-7xl font-monster tracking-tighter text-white">
                            FLAVOR PROFILE
                        </h2>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mb-12">
                        <p className="text-7xl md:text-9xl font-monster" style={{ color: product.color }}>
                            {product.flavorProfile.primary}
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                        {product.flavorProfile.notes.map((note, i) => (
                            <motion.span
                                key={note}
                                whileHover={{ scale: 1.1, y: -3 }}
                                className="px-6 py-3 text-lg md:text-xl font-display uppercase tracking-widest border-2 cursor-default"
                                style={{
                                    borderColor: product.color,
                                    color: i === 0 ? "black" : product.color,
                                    background: i === 0 ? product.color : "transparent",
                                    borderRadius: 0
                                }}
                            >
                                {note}
                            </motion.span>
                        ))}
                    </motion.div>

                    {/* Intensity meter */}
                    <motion.div variants={itemVariants} className="mt-16">
                        <p className="text-sm font-display uppercase tracking-widest text-white/40 mb-4">
                            Flavor Intensity
                        </p>
                        <div className="h-2 bg-white/10 w-full max-w-md">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${product.flavorProfile.intensity * 10}%` }}
                                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                                className="h-full"
                                style={{ background: product.color }}
                            />
                        </div>
                        <p className="mt-2 font-monster text-2xl" style={{ color: product.color }}>
                            {product.flavorProfile.intensity}/10
                        </p>
                    </motion.div>
                </div>
            </motion.section>

            {/* ============================================= */}
            {/* SECTION 5: NUTRITION FACTS */}
            {/* ============================================= */}
            <motion.section
                className="relative py-32 px-6 md:px-16 bg-neutral-950"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <div className="max-w-4xl mx-auto">
                    <motion.h2
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-monster tracking-tighter text-white mb-16"
                    >
                        NUTRITION FACTS
                    </motion.h2>

                    <motion.div
                        variants={itemVariants}
                        className="border-4 border-white p-8"
                        style={{ borderRadius: 0 }}
                    >
                        <div className="border-b-8 border-white pb-4 mb-4">
                            <p className="text-xl font-monster text-white">Serving Size {product.nutrition.servingSize}</p>
                        </div>

                        <div className="border-b-4 border-white pb-2 mb-4">
                            <div className="flex justify-between items-baseline">
                                <span className="text-4xl md:text-6xl font-monster" style={{ color: product.color }}>
                                    {product.nutrition.calories}
                                </span>
                                <span className="text-2xl font-monster text-white">Calories</span>
                            </div>
                        </div>

                        <table className="w-full font-display text-lg">
                            <tbody>
                                {[
                                    ["Total Fat", product.nutrition.totalFat],
                                    ["Sodium", product.nutrition.sodium],
                                    ["Total Carbohydrate", product.nutrition.totalCarbs],
                                    ["Sugars", product.nutrition.sugars],
                                    ["Protein", product.nutrition.protein],
                                ].map(([label, value]) => (
                                    <tr key={label} className="border-b border-white/20">
                                        <td className="py-3 text-white/70">{label}</td>
                                        <td className="py-3 text-right font-bold text-white">{value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-8 pt-4 border-t-4 border-white">
                            <p className="text-sm font-display uppercase tracking-widest text-white/40 mb-4">B-Vitamins</p>
                            <div className="grid grid-cols-4 gap-4 text-center">
                                {[
                                    ["B2", product.nutrition.vitaminB2],
                                    ["B3", product.nutrition.vitaminB3],
                                    ["B6", product.nutrition.vitaminB6],
                                    ["B12", product.nutrition.vitaminB12],
                                ].map(([vitamin, value]) => (
                                    <div key={vitamin}>
                                        <p className="text-2xl font-monster" style={{ color: product.color }}>{value}</p>
                                        <p className="text-sm font-display text-white/50">Vitamin {vitamin}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Warning */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-8 flex items-start gap-4 p-6 bg-red-900/20 border border-red-500/30"
                        style={{ borderRadius: 0 }}
                    >
                        <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={24} />
                        <p className="font-display text-sm text-red-200/80">
                            {product.warnings}
                        </p>
                    </motion.div>
                </div>
            </motion.section>

            {/* ============================================= */}
            {/* SECTION 6: AWARDS & CTA */}
            {/* ============================================= */}
            <motion.section
                className="relative py-32 px-6 md:px-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <div className="max-w-6xl mx-auto text-center">
                    <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mb-16">
                        <Award size={48} style={{ color: product.color }} />
                        <h2 className="text-5xl md:text-7xl font-monster tracking-tighter text-white">
                            RECOGNITION
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap justify-center gap-8 mb-20"
                    >
                        {product.awards.map((award) => (
                            <div
                                key={award}
                                className="px-8 py-4 border-2 font-monster text-xl md:text-2xl uppercase tracking-wider"
                                style={{ borderColor: product.color, color: product.color, borderRadius: 0 }}
                            >
                                {award}
                            </div>
                        ))}
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <HapticButton
                            onClick={() => setView("home")}
                            className="text-2xl md:text-3xl font-monster px-12 py-6 uppercase tracking-widest hover:scale-105 transition-transform"
                            style={{
                                background: product.color,
                                color: product.color === "#ffffff" ? "#000" : "#000",
                                borderRadius: 0
                            }}
                        >
                            EXPLORE MORE BEASTS
                        </HapticButton>
                    </motion.div>
                </div>
            </motion.section>

            {/* Footer spacer */}
            <div className="h-20 bg-black" />
        </div>
    );
};

export default ProductPage;
