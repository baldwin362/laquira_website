import { cn } from "@/lib/utils";

/**
 * The canonical Laquira logo path — see DESIGN.md.
 * Construction: circle r60 at (100,130) + two tangents to the apex (100,10).
 * Every variant below renders THIS EXACT STRING on a 200x200 canvas.
 * The icon variant translates it onto a 260x260 canvas; it is never scale()'d.
 */
export const LOGO_PATH = "M 100,10 L 151.96,100 A 60,60 0 1 1 48.04,100 Z";

/** Two-tone split: the same path drawn twice, each half clipped to a constant polygon. */
const CLIP_MASS = "252.2,-153.6 -47.8,366 298.6,566 598.6,46.4";
const CLIP_CUT = "247.8,-156.2 -52.2,363.8 -398.6,163.8 -98.6,-356.2";

export type LogoVariant = "two-tone" | "solid" | "icon" | "mono";

type LogoProps = {
    /**
     * "two-tone" — brand-mass + brand-deep, for 24px and up.
     * "solid"    — flat brand-deep, for below 24px.
     * "icon"     — app icon: brand-deep rounded tile, path translated 30,30 on a 260 canvas.
     * "mono"     — single colour via currentColor, for mono contexts.
     */
    variant?: LogoVariant;
    /** Rendered size in px. Scales the canvas via the viewBox, never the path. */
    size?: number;
    className?: string;
    /**
     * The two-tone clip ids are document-global. The clip geometry is a constant, so
     * repeated instances resolve to identical shapes and render correctly either way —
     * pass a distinct prefix if you need strictly unique ids in the DOM.
     */
    idPrefix?: string;
    title?: string;
};

export function Logo({
    variant = "two-tone",
    size = 32,
    className,
    idPrefix = "laquira-logo",
    title = "Laquira",
}: LogoProps) {
    const common = {
        width: size,
        height: size,
        className: cn("shrink-0", className),
        role: "img" as const,
        "aria-label": title,
    };

    if (variant === "icon") {
        return (
            <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" {...common}>
                <rect width="260" height="260" rx="44" fill="var(--color-brand-deep)" />
                {/* Translated, never scaled. */}
                <g transform="translate(30,30)">
                    <path d={LOGO_PATH} fill="var(--color-surface)" />
                </g>
            </svg>
        );
    }

    if (variant === "solid" || variant === "mono") {
        return (
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...common}>
                <path d={LOGO_PATH} fill={variant === "mono" ? "currentColor" : "var(--color-brand-deep)"} />
            </svg>
        );
    }

    const massId = `${idPrefix}-mass`;
    const cutId = `${idPrefix}-cut`;

    return (
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...common}>
            <defs>
                <clipPath id={massId}>
                    <polygon points={CLIP_MASS} />
                </clipPath>
                <clipPath id={cutId}>
                    <polygon points={CLIP_CUT} />
                </clipPath>
            </defs>
            <path d={LOGO_PATH} fill="var(--color-brand-mass)" clipPath={`url(#${massId})`} />
            <path d={LOGO_PATH} fill="var(--color-brand-deep)" clipPath={`url(#${cutId})`} />
        </svg>
    );
}
