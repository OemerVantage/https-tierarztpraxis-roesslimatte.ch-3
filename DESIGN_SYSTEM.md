# Design System & Visual Language

## 1. Core Tokens

### Colors
**Usage Rule:** ALWAYS use these token classes. NEVER use hardcoded hex values (e.g., `text-[#c9a962]` is FORBIDDEN).

| Token | Class | Hex | Role |
|-------|-------|-----|------|
| **Navy** | `bg-navy`, `text-navy` | `#1a2332` | Primary dark background, Secondary brand color |
| **Navy Light** | `bg-navy-light` | `#2a3442` | Card backgrounds on dark surfaces |
| **Gold** | `bg-gold`, `text-gold` | `#c9a962` | Primary brand color, Accents, Buttons, Icons |
| **Gold Dark** | `bg-gold-dark` | `#b89852` | Hover states for Gold |
| **Cream** | `bg-cream` | `#f5f0e8` | Main page background (Light mode) |
| **White** | `bg-white` | `#ffffff` | Card backgrounds on light surfaces |
| **Text** | `text-foreground` | (Navy) | Body text |
| **Muted** | `text-muted-foreground` | (Grey) | Subtitles, descriptions |

### Typography
**Font Families:**
- **Headings:** `font-serif` (Cormorant Garamond)
- **Body:** `font-sans` (Inter)

**Scale & Hierarchy:**
| Component | Element | Classes |
|-----------|---------|---------|
| **H1 (Hero)** | `h1` | `font-serif font-semibold text-3xl lg:text-4xl text-gold` |
| **H2 (Section)** | `h2` | `font-serif font-medium text-2xl lg:text-3xl text-navy` (or White on dark) |
| **H3 (Card)** | `h3` | `font-serif font-semibold text-xl text-gold` |
| **Body** | `p` | `font-sans text-sm leading-relaxed text-foreground/80` |
| **Label** | `span` | `font-sans text-xs font-medium tracking-wide` |

### Spacing & Layout
- **Container Padding:** `px-6 lg:px-10` (Standard container padding)
- **Section Spacing:** `py-12 lg:py-16` (Standard section vertical spacing)
- **Grid Gap:** `gap-4` or `gap-5`
- **Border Radius:** `rounded-lg` (Cards), `rounded-full` (Buttons)

## 2. Component Patterns

### Buttons
**Standard Button Component:** `components/ui/button.tsx`
- **Primary:** `bg-gold text-navy hover:bg-gold-dark rounded-full font-medium px-5 py-2`
- **Secondary (Outline):** `border border-white/50 text-white hover:border-gold hover:text-gold rounded-full`
- **Ghost/Link:** `text-gold hover:underline`

### Cards
1.  **Feature Card (Dark):**
    *   Bg: `bg-navy`
    *   Radius: `rounded-lg`
    *   Content: Icon (Gold circle), Title (Serif Gold), Desc (White/60)
2.  **Service Card (Image):**
    *   Aspect: `aspect-[3/4]`
    *   Overlay: `bg-gradient-to-t from-navy via-navy/60 to-transparent`
    *   Typography: H3 Serif Gold over image.

### Sections
- **Rhythm:** Alternate between **Cream** (`#f5f0e8`) and **White** backgrounds for light sections. Use **Navy** for strong contrast sections (Hero, Footer, Call to Action).
- **Header:** Serif, Center or Left aligned.
- **Content:** Max width containers to ensure readability (approx 65-75ch for text).

## 3. Do's and Don'ts

**DO:**
- Use `text-gold` instead of `text-[#c9a962]`.
- Use `font-serif` for ALL headings.
- Use `rounded-full` for all action buttons.
- Maintain `px-6 lg:px-10` for mobile/desktop consistancy.

**DON'T:**
- Introduce a third font family.
- Use sharp corners (always rounded).
- Use pure black (`#000`), always use Navy (`#1a2332`).
- Mix button styles (don't create square buttons).
