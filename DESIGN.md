---
name: CineMind AI
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#ffafd3'
  on-tertiary: '#620040'
  tertiary-container: '#e364a7'
  on-tertiary-container: '#560038'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#ffd8e7'
  tertiary-fixed-dim: '#ffafd3'
  on-tertiary-fixed: '#3d0026'
  on-tertiary-fixed-variant: '#85145a'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  hero-title:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  hero-title-mobile:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  metadata:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  section-gap: 80px
  content-margin: 40px
  gutter: 24px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is engineered to evoke the immersive, high-stakes atmosphere of a modern cinema lobby fused with the precision of a high-end AI interface. It targets film enthusiasts and industry professionals who value curation and technological sophistication.

The aesthetic follows a **Cinematic Glassmorphism** approach. It relies on deep obsidian canvases, high-fidelity translucency, and vibrant "light leaks" that mimic the glow of a projector. The interface should feel intelligent and personal, utilizing generous whitespace and ethereal light effects to guide the user's focus toward high-quality movie artwork.

## Colors
The palette is centered on **Obsidian (#020617)** to provide an infinite depth for movie posters to pop against. 

- **Primary Glow (Violet):** Used for AI-driven recommendations and primary calls to action. It should often be accompanied by a soft outer glow or "bloom" effect.
- **Secondary Glow (Indigo):** Used for navigation and interactive states.
- **Glass Surfaces:** Components utilize a semi-transparent slate base with a subtle 1px border to define edges within the dark environment.
- **Light Mode:** When toggled, the background shifts to a crisp **White (#FFFFFF)** with **Soft Gray (#F8FAFC)** surfaces, maintaining the same accent colors but reducing the glow intensity for better legibility.

## Typography
Typography is treated as a structural element of the "set." 

- **Headlines:** Sora provides a geometric, futuristic feel. For the "Hero Title" scale, use tight tracking to create a high-impact, editorial look.
- **Body:** Inter is used for its exceptional readability in dense metadata environments.
- **Metadata:** Use all-caps with generous letter spacing for film genres, release dates, and technical specs (e.g., "4K • DOLBY VISION").

## Layout & Spacing
The layout follows a **Fluid Cinematic Grid**.

- **Desktop:** 12-column grid with 40px outer margins and 24px gutters. Use large section gaps (80px+) to separate distinct movie collections (e.g., "AI For You" vs "Trending").
- **Mobile:** 4-column grid with 20px margins. Content should often use horizontal overflow carousels to maintain the feeling of an endless library.
- **Art Direction:** Imagery is the priority. Poster containers should use a 2:3 aspect ratio, while hero backdrops should occupy 60-80% of the viewport height with a bottom gradient fade into the obsidian background.

## Elevation & Depth
Depth is created through light and transparency rather than traditional shadows.

1.  **Backdrop Blurs:** Every surface overlaying the background must use a `backdrop-filter: blur(20px)`.
2.  **Inner Glows:** To define glass layers, use a subtle 1px white or violet inner stroke with 10% opacity.
3.  **AI Aura:** "AI-powered" elements should have a non-directional, diffused drop shadow using the `primary-glow` color (blur radius: 40px, opacity: 0.2).
4.  **Hover States:** When hovering over movie cards, they should scale up by 2% and increase the brightness of their inner glow.

## Shapes
This design system uses a very soft, modern silhouette to contrast with the technical nature of AI.

- **Primary Containers:** 1.5rem (`rounded-xl`) is the standard for cards and main UI containers.
- **Interactive Elements:** 2rem (`rounded-2xl`) for buttons and search bars to give them a tactile, "premium" feel.
- **Small Components:** 0.5rem (`rounded-md`) for tags and metadata badges.

## Components

- **Glass Buttons:** Primary buttons use a violet gradient with a subtle white inner-top border. Secondary buttons are transparent with a 1px glass border and a backdrop blur.
- **Movie Cards:** Edge-to-edge imagery with the metadata appearing on a glass overlay that slides up or fades in on hover.
- **AI "Pulse" Chip:** A small, pill-shaped badge used next to recommendations that features a slow, breathing animation of the `primary-glow` color.
- **Input Fields:** Search bars are oversized (64px height) with a 2rem corner radius and a faint indigo glow when focused.
- **Shimmering Skeletons:** Loading states should not be static gray; they must use a diagonal shimmering gradient that transitions from `bg-obsidian` to `surface-glass`.
- **Navigation:** A floating bottom-center navigation bar (glassmorphic) on mobile, or a top-fixed transparent header on desktop that becomes glassmorphic upon scrolling.