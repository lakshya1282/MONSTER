import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { productDetails } from "../data/productDetails";
import HapticButton from "../components/ui/HapticButton";
import { Search, Filter, X, ArrowLeft, Zap, Droplets, Flame } from "lucide-react";

// Convert productDetails object to array
const allProducts = Object.values(productDetails);

// Filter categories
const categories = [
    { id: "all", label: "All Products", icon: null },
    { id: "original", label: "Original", icon: Zap },
    { id: "ultra", label: "Zero Sugar", icon: Droplets },
    { id: "juice", label: "Juice", icon: Flame },
];

// Sort options
const sortOptions = [
    { id: "name-asc", label: "Name A-Z" },
    { id: "name-desc", label: "Name Z-A" },
    { id: "calories-low", label: "Calories: Low to High" },
    { id: "calories-high", label: "Calories: High to Low" },
    { id: "caffeine", label: "Most Caffeine" },
];

// Product card animation
const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", damping: 20, stiffness: 100 }
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

const ShopPage = ({ setView }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");
    const [sortBy, setSortBy] = useState("name-asc");
    const [showFilters, setShowFilters] = useState(false);

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let result = [...allProducts];

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.tagline.toLowerCase().includes(query) ||
                p.flavorProfile.primary.toLowerCase().includes(query)
            );
        }

        // Filter by category
        if (activeCategory !== "all") {
            result = result.filter(p => {
                if (activeCategory === "original") return p.id === "green";
                if (activeCategory === "ultra") return p.id === "ultra" || p.id === "red";
                if (activeCategory === "juice") return p.id === "pink";
                return true;
            });
        }

        // Sort
        result.sort((a, b) => {
            switch (sortBy) {
                case "name-asc":
                    return a.name.localeCompare(b.name);
                case "name-desc":
                    return b.name.localeCompare(a.name);
                case "calories-low":
                    return a.nutrition.calories - b.nutrition.calories;
                case "calories-high":
                    return b.nutrition.calories - a.nutrition.calories;
                case "caffeine":
                    const cafA = parseInt(a.energyBlend.find(i => i.name === "Caffeine")?.amount) || 0;
                    const cafB = parseInt(b.energyBlend.find(i => i.name === "Caffeine")?.amount) || 0;
                    return cafB - cafA;
                default:
                    return 0;
            }
        });

        return result;
    }, [searchQuery, activeCategory, sortBy]);

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
                    <div className="flex items-center justify-between gap-4">
                        {/* Back Button */}
                        <motion.button
                            whileHover={{ scale: 1.05, x: -3 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setView("home")}
                            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors font-ui text-sm uppercase tracking-widest"
                        >
                            <ArrowLeft size={20} />
                            <span className="hidden md:inline">Back</span>
                        </motion.button>

                        {/* Title */}
                        <h1 className="text-2xl md:text-4xl font-monster text-monster-green tracking-tight">
                            SHOP MONSTERS
                        </h1>

                        {/* Filter Toggle (Mobile) */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="md:hidden p-2 text-white/60 hover:text-white"
                        >
                            {showFilters ? <X size={24} /> : <Filter size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar Filters */}
                    <AnimatePresence>
                        {(showFilters || window.innerWidth >= 768) && (
                            <motion.aside
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="w-full md:w-64 flex-shrink-0 space-y-8"
                            >
                                {/* Search */}
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-3 font-ui">
                                        Search
                                    </label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Search products..."
                                            className="w-full bg-white/5 border border-white/10 pl-10 pr-4 py-3 font-ui text-white placeholder:text-white/30 focus:outline-none focus:border-monster-green transition-colors"
                                            style={{ borderRadius: 0 }}
                                        />
                                    </div>
                                </div>

                                {/* Categories */}
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-3 font-ui">
                                        Category
                                    </label>
                                    <div className="space-y-2">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setActiveCategory(cat.id)}
                                                className={`w-full flex items-center gap-3 px-4 py-3 font-ui text-left transition-all border ${activeCategory === cat.id
                                                    ? "bg-monster-green text-black border-monster-green"
                                                    : "bg-transparent text-white/70 border-white/10 hover:border-white/30"
                                                    }`}
                                                style={{ borderRadius: 0 }}
                                            >
                                                {cat.icon && <cat.icon size={18} />}
                                                {cat.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Sort */}
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-3 font-ui">
                                        Sort By
                                    </label>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 px-4 py-3 font-ui text-white focus:outline-none focus:border-monster-green cursor-pointer"
                                        style={{ borderRadius: 0 }}
                                    >
                                        {sortOptions.map((opt) => (
                                            <option key={opt.id} value={opt.id} className="bg-black">
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Results count */}
                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-sm font-ui text-white/40">
                                        Showing <span className="text-monster-green font-bold">{filteredProducts.length}</span> products
                                    </p>
                                </div>
                            </motion.aside>
                        )}
                    </AnimatePresence>

                    {/* Product Grid */}
                    <main className="flex-1">
                        <motion.div
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                            layout
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        variants={cardVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        layout
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ y: -8, transition: { duration: 0.2 } }}
                                        onClick={() => setView(product.id)}
                                        className="group cursor-pointer bg-neutral-950 border border-white/10 hover:border-white/30 overflow-hidden transition-all"
                                        style={{ borderRadius: 0 }}
                                    >
                                        {/* Product Image */}
                                        <div
                                            className="relative h-64 overflow-hidden"
                                            style={{ background: `linear-gradient(135deg, ${product.color}22, transparent)` }}
                                        >
                                            <motion.img
                                                src={product.heroImage}
                                                alt={product.name}
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                                            />
                                            {/* Overlay gradient */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent" />

                                            {/* Quick stats */}
                                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                                <span
                                                    className="px-3 py-1 text-xs font-ui uppercase tracking-wider"
                                                    style={{
                                                        background: product.color,
                                                        color: product.color === "#ffffff" ? "#000" : "#000"
                                                    }}
                                                >
                                                    {product.nutrition.calories} cal
                                                </span>
                                            </div>
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-6">
                                            <p className="text-xs uppercase tracking-widest text-white/40 mb-1 font-ui">
                                                {product.subtitle}
                                            </p>
                                            <h3
                                                className="text-xl font-monster tracking-tighter mb-2"
                                                style={{ color: product.color }}
                                            >
                                                {product.name}
                                            </h3>
                                            <p className="text-sm font-ui text-white/50 mb-4 line-clamp-2">
                                                {product.tagline}
                                            </p>

                                            {/* Flavor tags */}
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {product.flavorProfile.notes.slice(0, 2).map((note) => (
                                                    <span
                                                        key={note}
                                                        className="px-2 py-1 text-xs font-ui uppercase border border-white/20 text-white/60"
                                                        style={{ borderRadius: 0 }}
                                                    >
                                                        {note}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Energy stats */}
                                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                                <div className="flex items-center gap-1 text-sm">
                                                    <Zap size={14} style={{ color: product.color }} />
                                                    <span className="font-ui text-white/60">
                                                        {product.energyBlend.find(i => i.name === "Caffeine")?.amount}
                                                    </span>
                                                </div>
                                                <button
                                                    className="text-xs font-monster uppercase tracking-wider hover:underline"
                                                    style={{ color: product.color }}
                                                >
                                                    View Details →
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {/* Empty state */}
                        {filteredProducts.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-20"
                            >
                                <p className="text-4xl font-monster text-white/20 mb-4">NO MONSTERS FOUND</p>
                                <p className="font-ui text-white/40">Try a different search or filter</p>
                                <HapticButton
                                    onClick={() => {
                                        setSearchQuery("");
                                        setActiveCategory("all");
                                    }}
                                    className="mt-6 bg-monster-green text-black px-6 py-3"
                                >
                                    Clear Filters
                                </HapticButton>
                            </motion.div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
