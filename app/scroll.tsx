"use client";

import { useState, useEffect } from "react";

export function ScrollFade() {
    const [isVisible, setIsVisible] = useState<boolean>(true);

    useEffect(() => {
        const handleScroll = (): void => {
            if (window.scrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return isVisible;
}