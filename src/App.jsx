import React, { useState } from "react";
import Navbar from "./components/layout/Navbar";
import HomeScrollContainer from "./components/HomeScrollContainer";
import ProductPage from "./pages/ProductPage";
import ShopPage from "./pages/ShopPage";
import ScrollToTop from "./components/ui/ScrollToTop";
import HapticButton from "./components/ui/HapticButton";
import Loader from "./components/ui/Loader";
import { motion, AnimatePresence } from "framer-motion";

const App = () => {
  // Views: "home", "shop", "green", "ultra", "red", "pink"
  const [view, setView] = useState("home");
  const [isLoading, setIsLoading] = useState(true);

  // Check if current view is a product page
  const isProductPage = ["green", "ultra", "red", "pink"].includes(view);

  return (
    <div className="relative min-h-screen bg-monster-black">
      <AnimatePresence>
        {isLoading && <Loader onLoadingComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <React.Fragment>
          {/* Show Navbar on product and shop pages */}
          {view !== "home" && <Navbar setView={setView} />}

          <AnimatePresence mode="wait">
            {view === "home" ? (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <main>
                  {/* Scrollytelling Hero */}
                  <HomeScrollContainer setView={setView} />

                  {/* Shop CTA Section */}
                  <section className="py-32 bg-black relative overflow-hidden z-10">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 left-1/4 w-96 h-96 bg-monster-green rounded-full blur-[150px]" />
                      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-monster-green rounded-full blur-[150px]" />
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="container mx-auto px-6 text-center relative z-10"
                    >
                      <h2 className="text-6xl md:text-8xl font-monster text-white mb-6 tracking-tighter">
                        SHOP <span className="text-monster-green">MONSTERS</span>
                      </h2>
                      <p className="font-display text-xl text-white/60 mb-10 max-w-xl mx-auto">
                        Explore our full range of energy drinks. Find your perfect beast.
                      </p>
                      <HapticButton
                        onClick={() => setView("shop")}
                        hapticType="heavy"
                        className="px-12 py-5 bg-monster-green text-black text-2xl font-monster uppercase tracking-wider hover:bg-white hover:scale-105 transition-all"
                        style={{ borderRadius: 0 }}
                      >
                        Shop Now
                      </HapticButton>
                    </motion.div>
                  </section>

                  {/* Newsletter Section */}
                  <section className="py-40 bg-monster-green text-black text-center relative overflow-hidden z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="container mx-auto px-6 relative z-10"
                    >
                      <h2 className="text-7xl md:text-9xl mb-8 leading-none">JOIN THE PACK</h2>
                      <p className="font-monster text-2xl uppercase tracking-tighter mb-12 max-w-2xl mx-auto">
                        Get the latest news, athlete exclusive content, and event updates straight to your inbox.
                      </p>
                      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <input
                          type="email"
                          placeholder="ENTER YOUR EMAIL"
                          className="bg-black text-white px-8 py-4 font-monster text-xl w-full max-w-md focus:outline-none placeholder:text-neutral-500"
                        />
                        <HapticButton hapticType="heavy" className="w-full sm:w-auto px-12 bg-black text-monster-green hover:bg-white hover:text-black">
                          Sign Up
                        </HapticButton>
                      </div>
                    </motion.div>
                  </section>
                </main>
              </motion.div>
            ) : view === "shop" ? (
              <motion.div
                key="shop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ShopPage setView={setView} />
              </motion.div>
            ) : (
              <motion.div
                key={view}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ProductPage type={view} setView={setView} />
              </motion.div>
            )}
          </AnimatePresence>

          <footer className="py-20 border-t border-white/5 bg-black relative z-10">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 text-white">
              <div className="col-span-2">
                <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => setView("home")}>
                  <div className="w-8 h-8 bg-monster-green transform -skew-x-12 flex items-center justify-center">
                    <span className="font-monster text-black text-lg">M</span>
                  </div>
                  <span className="font-monster text-xl tracking-tighter">MONSTER ENERGY</span>
                </div>
                <p className="text-monster-gray font-display max-w-sm">
                  Powered by the spirit of competition and the will to win.
                </p>
              </div>
              <div>
                <h5 className="text-xl mb-6">Shop</h5>
                <ul className="space-y-4 text-monster-gray font-display">
                  <li><button onClick={() => setView("shop")} className="hover:text-monster-green transition-colors">All Products</button></li>
                  <li><button onClick={() => setView("green")} className="hover:text-monster-green transition-colors">Original Green</button></li>
                  <li><button onClick={() => setView("ultra")} className="hover:text-monster-green transition-colors">Ultra White</button></li>
                </ul>
              </div>
              <div>
                <h5 className="text-xl mb-6">Social</h5>
                <ul className="space-y-4 text-monster-gray font-display">
                  <li><a href="#" className="hover:text-monster-green transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-monster-green transition-colors">X / Twitter</a></li>
                  <li><a href="#" className="hover:text-monster-green transition-colors">YouTube</a></li>
                </ul>
              </div>
            </div>
            <div className="container mx-auto px-6 mt-20 pt-10 border-t border-white/5 text-center text-xs text-monster-gray uppercase tracking-widest font-display">
              © 2026 Monster Energy India. All Rights Reserved.
            </div>
          </footer>

          <ScrollToTop />
        </React.Fragment>
      )}
    </div>
  );
};

export default App;
