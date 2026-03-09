"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "./magnetic-button";

const links = [
    { href: "/", label: "Home" },
    { href: "/pricing", label: "Pricing" },
    { href: "/team", label: "Meet our team" },
];

export function Navbar() {
    const pathname = usePathname();
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 20) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    });

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-full flex items-center justify-between px-6 py-3 transition-all duration-300",
                scrolled ? "bg-white/80 backdrop-blur-xl shadow-lg border border-white/30" : "bg-white/70 backdrop-blur-xl border border-white/50 shadow-sm"
            )}
        >
            <div className="flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2">
                    {/* Blue Cluely-like logo mark */}
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1E82E0] to-[#1C38EA] flex items-center justify-center shadow-md">
                        <div className="w-3 h-3 rounded-sm bg-white" />
                    </div>
                    <span className="text-xl font-semibold tracking-tight text-[#111]">
                        Laquira
                    </span>
                </Link>
            </div>

            <nav className="hidden md:flex items-center gap-8">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                            "text-[15px] font-medium transition-colors hover:text-[#1E82E0]",
                            pathname === link.href ? "text-[#111]" : "text-[#626275]"
                        )}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>

            <div className="flex items-center gap-4">
                <MagneticButton strength={0.3}>
                    <Link
                        href="/contact"
                        className="btn-gradient px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-[0px_6px_20px_rgba(30,130,224,0.4)]"
                    >
                        Get a Custom quote
                    </Link>
                </MagneticButton>
            </div>
        </motion.header>
    );
}
