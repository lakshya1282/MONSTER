import React from "react";

const Overlay = ({ products, activeIndex, onPrev, onNext, setView }) => {
    const activeProduct = products[activeIndex];

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col justify-between z-10">
            {/* Top Navigation */}
            <nav className="w-full p-6 flex justify-between items-center text-white pointer-events-auto z-20">
                <img
                    src="/logo.png"
                    alt="Monster Energy"
                    className="h-26 md:h-30 object-contain cursor-pointer transition-transform hover:scale-105"
                    onClick={() => setView("home")}
                />
                <div className="hidden md:flex gap-6 font-medium uppercase tracking-widest text-xs">
                    <a href="#" className="hover:opacity-70 transition-opacity" style={{ color: activeProduct.color }}>Products</a>
                    <a href="#" className="hover:opacity-70 transition-opacity" style={{ color: activeProduct.color }}>Athletes</a>
                    <a href="#" className="hover:opacity-70 transition-opacity" style={{ color: activeProduct.color }}>Promotions</a>
                </div>
            </nav>

            {/* Middle Video Controls & CTA */}
            <div className="flex-1 flex items-end justify-between px-4 md:px-12 w-full relative pb-32">
                {/* Left Arrow */}
                <button
                    onClick={onPrev}
                    className="pointer-events-auto p-3 md:p-4 rounded-full border-2 text-white hover:bg-white/10 transition-all duration-500 transform hover:scale-110 isolate z-30 group"
                    style={{ borderColor: activeProduct.color, color: activeProduct.color }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 group-hover:-translate-x-1 transition-transform">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>
                </button>

                {/* Right Area: CTA - shifted down */}
                <div className="pointer-events-auto absolute right-8 md:right-16 bottom-32 flex flex-col items-end gap-2 text-white z-30">
                    <h2
                        className="text-3xl md:text-5xl font-semibold italic uppercase tracking-tighter text-right drop-shadow-lg transition-colors duration-500"
                        style={{ color: activeProduct.color }}
                    >
                        {activeProduct.name}
                    </h2>
                    <button
                        className="mt-2 px-6 py-2 text-black font-semibold uppercase tracking-wider text-sm hover:opacity-80 transition-all duration-500 skew-x-[-10deg]"
                        style={{ backgroundColor: activeProduct.color }}
                        onClick={() => setView(activeProduct.type)}
                    >
                        <span className="skew-x-[10deg] inline-block">Explore Beast</span>
                    </button>
                </div>

                {/* Right Arrow */}
                <button
                    onClick={onNext}
                    className="pointer-events-auto p-3 md:p-4 rounded-full border-2 text-white hover:bg-white/10 transition-all duration-500 transform hover:scale-110 isolate z-30 group"
                    style={{ borderColor: activeProduct.color, color: activeProduct.color }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 group-hover:translate-x-1 transition-transform">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                </button>
            </div>

            {/* Bottom Left: Product List */}
            <div className="p-6 md:p-10 w-full max-w-md pointer-events-auto z-20">
                <ul className="space-y-2">
                    {products.map((product, index) => (
                        <li
                            key={product.id}
                            className={`transition-all duration-500 ease-in-out cursor-pointer group`}
                            onClick={() => setView(product.type)}
                        >
                            <div
                                className={`flex items-baseline gap-4 transition-all duration-500 ${index === activeIndex ? "pl-3 border-l-2" : ""}`}
                                style={index === activeIndex ? { borderColor: activeProduct.color } : {}}
                            >
                                <span className={`text-lg md:text-2xl font-medium italic uppercase tracking-tighter transition-colors duration-500 ${index === activeIndex ? "text-white scale-105 origin-left" : "text-white/40 group-hover:text-white/70"}`}>
                                    {product.name}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Overlay;
