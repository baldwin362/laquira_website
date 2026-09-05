"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MagneticButton } from "./magnetic-button";
import { Logo } from "./logo";

const links = [
    { href: "/", label: "Home" },
    { href: "/pricing", label: "Pricing" },
    { href: "/team", label: "Meet our team" },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        // Floating pill header.
        //
        // sticky + a real top margin, deliberately NOT fixed: a sticky element
        // stays in normal flow, so the page reserves margin-top + height
        // (= --header-total-h) on its own. That is the fix for the old overlay
        // bug — there is no separate padding that can fall out of step with
        // the pill's real height. `top` matches the margin so it pins exactly
        // where it already sits and never jumps on the first scroll.
        <header className="sticky top-[var(--header-gap)] z-50 mt-[var(--header-gap)] w-full px-[var(--header-gap)]">
            <div className="nav-pill mx-auto w-full max-w-6xl h-[var(--header-h)] flex items-center justify-between px-6">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <Logo variant="two-tone" size={32} />
                        <span className="text-xl font-semibold tracking-tight text-ink">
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
                                "text-[15px] font-medium transition-colors hover:text-ink",
                                pathname === link.href ? "text-ink" : "text-ink-muted"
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
                            className="btn-primary px-5 py-2.5 rounded-[6px] text-sm font-semibold"
                        >
                            Get a Custom quote
                        </Link>
                    </MagneticButton>
                </div>
            </div>
        </header>
    );
}
