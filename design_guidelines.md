# Link-in-Bio App Design Guidelines

## Design Approach: Reference-Based
Drawing inspiration from **Linktree** (industry leader), **Instagram** (visual polish), and **Notion** (clean card design) to create a modern, aesthetic link-in-bio experience that prioritizes personal branding and intuitive navigation.

**Core Principles:**
- Mobile-first design (primary usage context)
- Centered, focused single-column layout
- Clean card-based architecture
- Strong visual hierarchy from profile to links
- Smooth, subtle interactions

---

## Typography System

**Profile Name:** Font size 2xl to 3xl, font weight 700 (bold), tracking tight
**Bio Description:** Font size base to lg, font weight 400 (normal), line height relaxed, max-width prose
**Link Titles:** Font size base to lg, font weight 600 (semibold)
**Link Descriptions (if used):** Font size sm, font weight 400, opacity 80%
**Footer Text:** Font size xs to sm, font weight 400

**Font Stack:** Single modern sans-serif family via Google Fonts (Inter, DM Sans, or Satoshi)

---

## Layout & Spacing System

**Spacing Primitives:** Use Tailwind units of 3, 4, 6, 8, and 12 consistently throughout
- Small gaps: 3-4 units
- Component padding: 4-6 units
- Section spacing: 8-12 units

**Container Structure:**
- Outer container: max-w-md (448px) centered with mx-auto
- Horizontal padding: px-6 on mobile, px-8 on tablet+
- Vertical padding: py-12 on mobile, py-16 on desktop

**Profile Section:**
- Profile image: w-24 h-24 to w-32 h-32, rounded-full
- Spacing below image: mb-4
- Name to bio gap: mb-3
- Bio to links gap: mt-8 to mt-12

**Link Cards Grid:**
- Single column stack with gap-3 to gap-4
- Each card: full width with rounded-2xl
- Card padding: p-4 to p-6
- Minimum touch target: min-h-16

---

## Component Library

### Profile Section
- Centered layout with items-center
- Profile image with subtle shadow (shadow-lg)
- Name text centered
- Bio description centered with max-w-sm to max-w-md
- All elements stacked vertically with consistent spacing

### Social Link Cards
**Structure:**
- Flex row layout with items-center justify-between
- Icon on left (w-6 h-6), platform name in center, arrow/chevron on right
- Full-width clickable area with cursor-pointer
- Border radius: rounded-2xl for modern feel
- Subtle shadow: shadow-sm with hover:shadow-md transition

**Icons:**
- Use **Font Awesome** CDN for social platform icons (Instagram, Twitter, LinkedIn, GitHub, TikTok, YouTube, etc.)
- Icon size: w-6 h-6 (24px)
- Wrapped in flex container for alignment

**Hover States:**
- Transform: translate-y-[-2px] for subtle lift
- Shadow increase: from shadow-sm to shadow-md
- Transition: all 200ms ease-in-out
- Scale: scale-[1.02] for gentle growth

### Background Treatment
- Gradient background spanning full viewport height
- Subtle pattern or mesh gradient overlay
- Ensures content remains readable against any background

### Footer Section
- Centered text at bottom
- Font size xs to sm
- Spacing: mt-12 to mt-16 from last link
- Simple powered-by or creator credit

---

## Responsive Behavior

**Mobile (default):**
- Profile image: w-24 h-24
- Typography: base sizes
- Padding: px-6, py-12
- Container: max-w-md

**Tablet (md:):**
- Profile image: w-28 h-28
- Slightly increased padding: px-8, py-14
- Typography scaling: +0.125rem on key elements

**Desktop (lg:):**
- Profile image: w-32 h-32
- Maximum padding: px-8, py-16
- Centered single column maintains focus (no multi-column expansion)

---

## Animations & Interactions

**Minimize Animations:** Keep interactions subtle and purposeful
- Link card hover: 200ms ease-in-out transitions only
- No complex scroll animations
- No entrance animations on page load
- Simple opacity transitions for any state changes

**Click Feedback:**
- Active state: scale-[0.98] for tactile press feel
- Return to normal on release

---

## Images

**Profile Picture:**
- Placeholder: Random profile image from Unsplash or similar service
- Dimensions: 128x128 to 256x256 (use higher res for retina displays)
- Treatment: rounded-full with subtle shadow
- Border: Optional 2-3px border for definition

**No Hero Image Required:** This is a focused single-page app centered around profile and links, not a marketing landing page. Background treatment provides visual interest without imagery.

---

## Accessibility

- All link cards are keyboard navigable with proper focus states
- Focus ring: ring-2 ring-offset-2 for clear keyboard navigation
- Semantic HTML: Use <a> tags for all social links with proper href attributes
- Alt text on profile image with descriptive name
- Sufficient contrast ratios maintained (will be verified during color implementation)
- Touch targets minimum 44x44px for mobile usability

---

## Key Differentiators

**Clean Card Architecture:** Each social link is a beautifully crafted card with clear hierarchy (icon + platform + arrow)
**Personal Branding Focus:** Profile section commands attention with generous spacing and typography scale
**Mobile-First Excellence:** Optimized for the primary usage context (accessed via mobile bio links)
**Interaction Polish:** Subtle, smooth transitions create premium feel without distraction

This design creates a polished, professional link-in-bio experience that puts personal branding first while maintaining intuitive navigation and aesthetic appeal.