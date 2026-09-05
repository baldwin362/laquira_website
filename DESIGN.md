LAQUIRA — BRAND SPEC

CANONICAL LOGO PATH (identical across all assets, never scaled)
M 100,10 L 151.96,100 A 60,60 0 1 1 48.04,100 Z
Construction: circle r60 at (100,130) + two tangents to apex (100,10)
Canvas 200x200. App icon canvas 260x260 with the path TRANSLATED 30,30.

COLORS
#33636B  brand-mass    logo dominant mass (two-tone)
#0B3D45  brand-deep    logo small slice + button fill + solid fallback
#F4F6F5  surface       page background
#FFFFFF  surface-raised
#16211F  ink           text primary
#5A6764  ink-muted     text secondary
#5FB8A6  accent        underlines, active states — max 5% of surface

RULES
Two-tone logo at 24px+. Solid #0B3D45 below 24px and in mono contexts.
No gradients on components, buttons, text, icons or surfaces.
Flat fills only.
ONE exception: the brand halo — a single soft radial ring built from
brand-deep, brand-mass and accent at low opacity, fixed behind all page
content. One element for the document, never one per section.
Controlled by --brand-halo-opacity.
Never #FFF page background, never #000 text.
Display serif (Bodoni Moda) only at 28px and above.
Accent never exceeds ~5% of surface area.
Minimum contrast: all body text ≥4.5:1 against its background.
