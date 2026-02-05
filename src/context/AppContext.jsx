import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import Lenis from "lenis";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [hapticsEnabled, setHapticsEnabled] = useState(() => {
    const saved = localStorage.getItem("hapticsEnabled");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [lenis, setLenis] = useState(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    // Optimized Lenis config for ultra-smooth scroll
    const lenisInstance = new Lenis({
      duration: 1.5, // Slower, smoother
      easing: (t) => 1 - Math.pow(1 - t, 4), // Quartic ease-out for buttery feel
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.8, // Slower wheel = smoother for frame sequences
      smoothTouch: true, // Enable for mobile
      touchMultiplier: 1.5,
      infinite: false,
      lerp: 0.08, // Lower lerp = smoother interpolation
    });

    setLenis(lenisInstance);

    // RAF loop
    function raf(time) {
      lenisInstance.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    }

    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      lenisInstance.destroy();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("hapticsEnabled", JSON.stringify(hapticsEnabled));
  }, [hapticsEnabled]);

  const triggerHaptic = (type = "medium") => {
    if (!hapticsEnabled || !window.navigator.vibrate) return;

    switch (type) {
      case "light":
        window.navigator.vibrate(10);
        break;
      case "medium":
        window.navigator.vibrate(30);
        break;
      case "heavy":
        window.navigator.vibrate(60);
        break;
      default:
        window.navigator.vibrate(20);
    }
  };

  return (
    <AppContext.Provider
      value={{
        hapticsEnabled,
        setHapticsEnabled,
        triggerHaptic,
        lenis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
