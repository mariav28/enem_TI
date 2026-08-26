---
name: RioMonte Adventure
colors:
  surface: '#fff8f6'
  surface-dim: '#f8d1cb'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e5'
  surface-container-high: '#ffe2dd'
  surface-container-highest: '#ffdad4'
  on-surface: '#2b1613'
  on-surface-variant: '#42493e'
  inverse-surface: '#422a26'
  inverse-on-surface: '#ffedea'
  outline: '#72796e'
  outline-variant: '#c2c9bb'
  surface-tint: '#3b6934'
  primary: '#154212'
  on-primary: '#ffffff'
  primary-container: '#2d5a27'
  on-primary-container: '#9dd090'
  inverse-primary: '#a1d494'
  secondary: '#a14000'
  on-secondary: '#ffffff'
  secondary-container: '#ff7528'
  on-secondary-container: '#5f2200'
  tertiary: '#3a3933'
  on-tertiary: '#ffffff'
  tertiary-container: '#515049'
  on-tertiary-container: '#c5c2b9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bcf0ae'
  primary-fixed-dim: '#a1d494'
  on-primary-fixed: '#002201'
  on-primary-fixed-variant: '#23501e'
  secondary-fixed: '#ffdbcc'
  secondary-fixed-dim: '#ffb694'
  on-secondary-fixed: '#351000'
  on-secondary-fixed-variant: '#7b2f00'
  tertiary-fixed: '#e5e2d9'
  tertiary-fixed-dim: '#c9c6bd'
  on-tertiary-fixed: '#1c1c16'
  on-tertiary-fixed-variant: '#484740'
  background: '#fff8f6'
  on-background: '#2b1613'
  surface-variant: '#ffdad4'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.1'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 12px
  stack-md: 32px
  stack-lg: 64px
---

## Brand & Style

The brand identity captures the intersection of rugged outdoor exploration and professional modern tourism. The design system focuses on a **Modern-Tactile** aesthetic—blending the cleanliness of high-end SaaS with the organic textures of nature. 

The target audience consists of young professionals and adventure seekers who value safety and expertise as much as adrenaline. The UI evokes a sense of "Reliable Excitement" through the use of expansive nature photography, high-contrast action colors, and a grounded color palette. Whitespace is used generously to prevent the information-heavy nature of travel bookings from feeling cluttered, maintaining a premium and focused atmosphere.

## Colors

The palette is derived from the natural landscape of RioMonte. 

- **Primary (Forest Green):** Used for primary navigation, brand markers, and success states. It represents stability and the natural environment.
- **Secondary (Burnt Orange):** Reserved strictly for Actionable items (CTAs) and critical highlights. It provides the "Radical" energy and ensures high visibility against green landscapes.
- **Tertiary (Sand Beige):** The foundational background color. It is warmer and more inviting than pure white, reducing eye strain and feeling more "organic."
- **Neutral (Earth Brown):** Used for typography and deep structural borders. It provides better legibility and a softer "premium" feel compared to harsh blacks.

## Typography

This design system utilizes two distinct sans-serifs to balance "Modern/Professional" with "Friendly/Accessible."

**Hanken Grotesk** is used for headlines and labels. Its sharp, contemporary geometry provides the "Radical" and "Modern" edge. Heavy weights (Bold/ExtraBold) are preferred for titles to convey strength.

**Plus Jakarta Sans** is used for body copy and UI elements. Its softer, rounded terminals make long descriptions of tours easy to read and approachable.

- Use **All-Caps** for `label-bold` tokens when used in buttons or category tags.
- Maintain tight line-heights for large displays to create a high-impact editorial look.

## Layout & Spacing

The layout follows a **Fluid Grid** system with a fixed maximum width to ensure readability on ultra-wide monitors.

- **Desktop (1440px+):** 12-column grid, 24px gutters, and 80px side margins.
- **Tablet (768px - 1024px):** 8-column grid, 20px gutters, and 40px side margins.
- **Mobile (<768px):** 4-column grid, 16px gutters, and 16px side margins.

Vertical rhythm is strictly 8px-based. Use `stack-lg` for separating major sections (e.g., Hero to Featured Tours) to maintain the "generous spacing" requirement of the brand.

## Elevation & Depth

This design system avoids heavy drop shadows in favor of **Tonal Layering** and **Soft Ambient Occlusion**.

- **Level 0 (Base):** Sand Beige (#F5F2E8).
- **Level 1 (Cards/Surface):** Pure White (#FFFFFF). Use a very subtle, highly diffused shadow (0px 4px 20px rgba(62, 39, 35, 0.05)) to lift cards from the beige background.
- **Overlays:** Use a "Glass" effect for navigation bars when scrolling over images—Backdrop Filter (Blur 12px) with a 70% opacity white fill.
- **Depth Cues:** Interactive elements should "lift" (increase shadow spread) or "press" (move 2px down) to provide tactile feedback typical of a professional, modern app.

## Shapes

The shape language is "Soft-Modern." While the brand is adventurous (implying sharp edges), the "Professional/Trustworthy" aspect is reinforced through consistent rounding.

- **Base Components:** 0.5rem (8px) for buttons and input fields.
- **Large Components:** 1rem (16px) for cards and content containers.
- **Full Rounding:** Used for tags/chips and specific icon containers to create visual variety.
- **Images:** All hero and gallery images must carry the `rounded-xl` (1.5rem / 24px) property to soften the "Adventure" photography and make it feel premium and curated.

## Components

### Buttons
- **Primary:** Burnt Orange background, White text, Bold weight, 0.5rem radius. 
- **Secondary:** Earth Brown border (2px), Earth Brown text, Transparent background.
- **State Changes:** On hover, Primary buttons shift 10% darker.

### Cards (Adventure Cards)
- Background: White. 
- Image: Top-aligned with 24px radius (top only).
- Padding: 24px internal padding for text and price info.
- Hover: Slight scale-up (1.02x) and increased shadow.

### Input Fields
- Background: White or slightly darker beige. 
- Border: 1px Earth Brown at 20% opacity. 
- Focus: Border becomes 2px Primary Green.

### Chips/Tags (Difficulty Level)
- Style: Pill-shaped.
- "Hard" = Burnt Orange background with white text.
- "Moderate" = Primary Green background with white text.
- "Easy" = Earth Brown background with white text.

### Image Treatment
- Use large, high-resolution imagery. 
- Apply a subtle dark-to-transparent gradient overlay at the bottom of hero images to ensure text legibility if white text is used over images.