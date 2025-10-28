# VelarisX402 Design Guidelines

## Design Approach
**Modern Solana-Native Design** for VelarisX402's autonomous yield platform with x402 internet-native payment protocol integration. The design emphasizes trust, technological sophistication, and seamless user experience with strategic 3D animations using Lucide icons, optimized for Solana's high-speed DeFi ecosystem.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Primary Blue: `#191F99` - Main brand color for CTAs, accents, and key interactive elements
- Pure White: `#FFFFFF` - Text on dark backgrounds, light surfaces
- Pure Black: `#000000` - Primary backgrounds, dark surfaces

**Supporting Palette:**
- Dark Gray: `220 13% 8%` - Card backgrounds, elevated surfaces  
- Mid Gray: `220 10% 20%` - Secondary backgrounds
- Light Gray: `220 10% 85%` - Subtle borders on light backgrounds
- Border Dark: `220 13% 15%` - Borders on dark backgrounds
- Blue Gradient: Linear gradient from `#191F99` to `#2D35CC` for premium accents and borders

**Usage Pattern:**
- Backgrounds: Black `#000000` for main page background
- Cards: Dark gray `220 13% 8%` for elevated surfaces
- CTAs: Primary blue `#191F99` with white text
- Borders: Subtle gradient borders (1-2px) using blue gradient
- Text: White on dark backgrounds with excellent contrast
- Accent text: Primary blue `#191F99` for highlights

### B. Typography

**Font Stack:**
- Primary: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif
- Already configured in index.css

**Type Scale:**
- Hero Headline: 64px/72px (desktop), 40px/48px (mobile), font-weight: 700
- Section Headers: 48px/56px (desktop), 32px/40px (mobile), font-weight: 700
- Subsection Titles: 32px/40px (desktop), 24px/32px (mobile), font-weight: 600
- Body Text: 18px/28px (desktop), 16px/24px (mobile), font-weight: 400
- Small Text: 14px/20px, font-weight: 400
- Accent Color for special text: Use primary blue sparingly

### C. Layout System

**Spacing System:**
- Section padding: py-24 md:py-32 for major sections
- Card padding: p-8 md:p-12
- Grid gaps: gap-6 md:gap-8 lg:gap-12
- Consistent spacing: 16px, 24px, 32px, 48px units

**Container System:**
- Max width: max-w-7xl mx-auto px-6 md:px-8
- Hero sections: Full width with inner max-w-7xl container
- Content sections: max-w-6xl for focused content

**Grid Patterns:**
- Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Metrics: grid-cols-2 md:grid-cols-4
- Two-column content: grid-cols-1 lg:grid-cols-2

### D. Component Specifications

**Navigation Bar:**
- Fixed header with backdrop blur: `backdrop-blur-lg bg-black/90 border-b border-gray-800`
- Height: 72px
- Logo on left (VelarisX402 with icon)
- Navigation links in center/right: Features, How It Works, About
- CTA buttons: "Connect Wallet" (outline) and "Get Started" (primary)
- Mobile: Hamburger menu with slide-in overlay
- Lucide icons: Menu, X for mobile navigation

**Hero Section:**
- Full viewport height (min-h-screen) with centered content
- Large animated headline: "Your Autonomous Yield Partner"
- Subtitle: "Maximize your returns on Solana with AI-powered yield optimization and x402 internet-native payment protocol"
- Dual CTA buttons: "Get Started" (solid blue) + "Learn More" (outline white)
- Background: Animated 3D geometric shapes using Lucide icons (subtle, non-distracting)
- 3D animated Lucide icons: Zap, TrendingUp, Shield, BarChart3 floating with rotation

**Feature Cards:**
- Dark card backgrounds with gradient borders (blue gradient)
- Border style: `border border-transparent bg-gradient-to-br from-[#191F99] to-[#2D35CC] p-[1px]`
- Inner card: `bg-[hsl(220_13%_8%)] rounded-lg`
- Lucide icon in blue circle (56px) at top
- Title (24px font-weight: 600) + Description (16px)
- Hover: Subtle lift effect (transform translateY(-4px)) with glow
- Icons to use: Zap (Speed), Target (Precision), Shield (Security), BarChart3 (Analytics), Lock (Safety), Sparkles (Automation)

**Metrics Dashboard:**
- Grid of stat cards with gradient borders
- Large number display (48px bold) + Label (14px text-gray-400)
- Animated counter effects on scroll
- Sample metrics: APY %, Total Value Locked, Active Users, Transactions

**3D Icon Demonstrations:**
- Interactive 3D Lucide icons using Three.js + React Three Fiber
- Continuous slow rotation animation (360° every 10s)
- Hover: Scale 1.2x + glow effect
- Icons: Cpu, Network, Layers, Activity, Workflow
- Dark spotlight background with subtle radial gradient

**How It Works Section:**
- Step-by-step flow with numbered cards
- Each step has icon + title + description
- Connected with dotted lines or arrows on desktop
- Icons: ArrowRight, CheckCircle2 for progression

**Call-to-Action Sections:**
- Gradient background using blue gradient
- Large heading + supporting text + primary CTA button
- Positioned after features and before footer

**Footer:**
- 3-4 column layout (desktop), stacked (mobile)
- Columns: Product, Resources, Company, Social
- Social icons using Lucide: Twitter, Github, MessageCircle (Discord), Send (Telegram)
- Copyright and legal links at bottom
- Dark background `bg-[hsl(220_13%_5%)]` with subtle top border

### E. Animations & Interactions

**3D Animations (Three.js + React Three Fiber):**
- Floating Lucide icon meshes with continuous rotation
- Subtle up/down floating motion (y-axis translation)
- Hover interactions: Scale up + faster rotation
- Ambient lighting with blue tint matching brand color

**Page Transitions:**
- Fade-up entrance for sections using Framer Motion
- Initial: `opacity-0 translateY(20px)`
- Animate to: `opacity-1 translateY(0)`
- Stagger children with 100ms delays

**Hover States:**
- Cards: Lift (-4px) + border glow (shadow-xl shadow-blue-500/20)
- Buttons: Scale 1.02 + brightness increase
- Links: Underline animation from center outward

**Scroll Animations:**
- Intersection Observer for reveal animations
- Number counters with easing when in viewport
- Icons rotate and fade in
- Parallax effect on hero background elements

### F. Responsive Design

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Mobile Optimizations:**
- Stack all grid layouts to single column
- Reduce font sizes by ~30%
- Hamburger menu for navigation
- Touch-friendly button sizes (min 44px height)
- Reduce animation complexity for performance
- Full-width CTAs on mobile

**Desktop Enhancements:**
- Multi-column layouts
- Larger 3D animations
- Parallax scrolling effects
- Hover states more pronounced

## Critical Implementation Notes

**Color Implementation in index.css:**
- Primary: `234 89% 35%` (for #191F99)
- Background: `0 0% 0%` (pure black)
- Card: `220 13% 8%` (dark gray)
- Foreground: `0 0% 98%` (near white)
- All colors already use HSL space-separated format

**Performance:**
- Maintain 60fps for all animations
- Use transform and opacity for animations only
- Lazy load 3D components below fold
- Optimize Three.js scene with proper lighting

**Accessibility:**
- ARIA labels on all interactive 3D elements
- Keyboard navigation for all interactive elements
- High contrast ratios (WCAG AAA where possible)
- Focus indicators visible and clear

**Production Ready:**
- SEO meta tags with Open Graph
- Favicon and app icons
- Optimized images (if any)
- Analytics-ready structure
- Clean, semantic HTML
