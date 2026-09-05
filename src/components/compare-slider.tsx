"use client";

import React, { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface CompareSliderProps {
    beforeImage: string;
    afterImage: string;
}

export function CompareSlider({ beforeImage, afterImage }: CompareSliderProps) {
    const [sliderPosition, setSliderPosition] = useState(95);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (clientX: number) => {
        if (!containerRef.current) return;
        const { left, width } = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - left, width));
        const percent = Math.max(0, Math.min((x / width) * 100, 100));
        setSliderPosition(percent);
    };

    const onMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;
        handleMove(e.clientX);
    };

    const onTouchMove = (e: TouchEvent) => {
        if (!isDragging) return;
        handleMove(e.touches[0].clientX);
    };

    const handleDragEnd = () => setIsDragging(false);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener("mouseup", handleDragEnd);
            window.addEventListener("touchend", handleDragEnd);
            window.addEventListener("mousemove", onMouseMove as any);
            window.addEventListener("touchmove", onTouchMove as any, { passive: false });
        } else {
            window.removeEventListener("mouseup", handleDragEnd);
            window.removeEventListener("touchend", handleDragEnd);
            window.removeEventListener("mousemove", onMouseMove as any);
            window.removeEventListener("touchmove", onTouchMove as any);
        }
        return () => {
            window.removeEventListener("mouseup", handleDragEnd);
            window.removeEventListener("touchend", handleDragEnd);
            window.removeEventListener("mousemove", onMouseMove as any);
            window.removeEventListener("touchmove", onTouchMove as any);
        };
    }, [isDragging]);

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden cursor-ew-resize select-none bg-surface"
            onMouseDown={(e) => {
                setIsDragging(true);
                handleMove(e.clientX);
                e.preventDefault();
            }}
            onTouchStart={(e) => {
                setIsDragging(true);
                handleMove(e.touches[0].clientX);
            }}
        >
            {/* Before Image (Background, Bad Website) */}
            <div className="absolute inset-0 w-full h-full">
                <Image
                    src={beforeImage}
                    alt="Before Website Design"
                    fill
                    className="object-cover object-top filter grayscale-[50%] contrast-75 brightness-75 scale-[1.02]"
                />
                <div className="absolute top-4 left-6 surface-panel px-3 py-1.5 rounded-full text-xs font-semibold text-ink-muted z-10 pointer-events-none">
                    Outdated Design
                </div>
            </div>

            {/* After Image (Foreground, Good Website) */}
            <div
                className="absolute inset-0 w-full h-full shadow-[inset_10px_0_20px_rgba(0,0,0,0.2)]"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
                <Image
                    src={afterImage}
                    alt="After Website Design"
                    fill
                    unoptimized={afterImage.endsWith('.webp')}
                    className="object-cover object-top scale-[1.02] transition-transform duration-700 hover:scale-100"
                />
                <div className="absolute top-4 right-6 surface-panel px-3 py-1.5 rounded-full text-xs font-semibold text-ink z-10 pointer-events-none">
                    Laquira Modernization
                </div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-surface-raised cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
                {/* Handle Grip */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-surface-raised rounded-full flex items-center justify-center border-2 border-brand-deep transition-transform hover:scale-110 active:scale-95 duration-200">
                    <MoveHorizontal className="w-5 h-5 text-brand-deep" />
                </div>
            </div>
        </div>
    );
}
