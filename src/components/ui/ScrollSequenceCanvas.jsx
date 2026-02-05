import React, { useEffect, useRef, useState, useCallback } from "react";
import { useMotionValueEvent } from "framer-motion";

const ScrollSequenceCanvas = ({ progress, images, zoom = 1.3 }) => {
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);
    const [isReady, setIsReady] = useState(false);
    const currentFrameRef = useRef(0);
    const rafRef = useRef(null);

    // Preload all images on mount
    useEffect(() => {
        let mounted = true;
        imagesRef.current = [];

        console.log(`🎬 Loading ${images.length} frames...`);

        let loaded = 0;
        let failed = 0;

        images.forEach((src, index) => {
            const img = new Image();
            img.src = src;

            img.onload = () => {
                loaded++;
                imagesRef.current[index] = img;

                if (loaded + failed === images.length && mounted) {
                    console.log(`✅ Loaded: ${loaded}/${images.length}`);
                    setIsReady(true);
                    renderFrame(0);
                }
            };

            img.onerror = () => {
                failed++;
                imagesRef.current[index] = null;

                if (loaded + failed === images.length && mounted) {
                    if (loaded > 0) {
                        setIsReady(true);
                        renderFrame(0);
                    }
                }
            };
        });

        return () => {
            mounted = false;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [images]);

    // Render a specific frame - ZOOMED and CENTERED
    const renderFrame = useCallback((frameIndex) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const img = imagesRef.current[frameIndex];
        if (!img) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        if (!iw || !ih) return;

        const cw = canvas.width;
        const ch = canvas.height;

        // Clear
        ctx.clearRect(0, 0, cw, ch);

        // Object-fit: cover with ZOOM multiplier to crop black edges
        const baseScale = Math.max(cw / iw, ch / ih);
        const scale = baseScale * zoom; // Apply zoom

        const scaledWidth = iw * scale;
        const scaledHeight = ih * scale;

        // Center offset
        const x = (cw - scaledWidth) / 2;
        const y = (ch - scaledHeight) / 2;

        ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
        currentFrameRef.current = frameIndex;
    }, [zoom]);

    // Setup canvas size
    useEffect(() => {
        const setupCanvas = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            if (isReady && imagesRef.current[currentFrameRef.current]) {
                renderFrame(currentFrameRef.current);
            }
        };

        setupCanvas();
        window.addEventListener("resize", setupCanvas);
        return () => window.removeEventListener("resize", setupCanvas);
    }, [isReady, renderFrame]);

    // Smooth scroll listener with RAF throttling
    useMotionValueEvent(progress, "change", (value) => {
        if (!isReady) return;

        // Cancel any pending frame
        if (rafRef.current) cancelAnimationFrame(rafRef.current);

        rafRef.current = requestAnimationFrame(() => {
            const frameIndex = Math.min(
                Math.max(0, Math.round(value * (images.length - 1))),
                images.length - 1
            );

            if (frameIndex !== currentFrameRef.current && imagesRef.current[frameIndex]) {
                renderFrame(frameIndex);
            }
        });
    });

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                willChange: "contents",
            }}
        />
    );
};

export default ScrollSequenceCanvas;
