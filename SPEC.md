# WordPress Developer Landing Page Specification

## 1. Project Overview

- **Project Name**: WPDeveloper Vietnam Landing Page
- **Type**: Single-page marketing website
- **Core Functionality**: Convert Vietnamese business owners seeking WordPress development services into clients
- **Target Users**: Small business owners, startups, marketers in Vietnam needing WordPress websites

---

## 2. UI/UX Specification

### Layout Structure

| Section      | Purpose                 | Layout                                 |
| ------------ | ----------------------- | -------------------------------------- |
| Header       | Navigation + Logo       | Fixed, transparent → solid on scroll   |
| Hero         | Value proposition + CTA | Full viewport height, centered content |
| Services     | Offerings display       | 3-column grid (stacks on mobile)       |
| Portfolio    | Work samples            | Horizontal scroll carousel on mobile   |
| Testimonials | Social proof            | Card grid                              |
| Process      | How we work             | Vertical timeline                      |
| Pricing      | Packages                | 3-column comparison table              |
| FAQ          | Common questions        | Accordion list                         |
| CTA          | Final conversion        | Full-width banner                      |
| Footer       | Contact + links         | Multi-column                           |

### Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Visual Design

#### Color Palette

| Role           | Color           | Hex       |
| -------------- | --------------- | --------- |
| Primary        | Deep Ocean Blue | `#1a365d` |
| Primary Light  | Soft Blue       | `#2c5282` |
| Accent         | Warm Coral      | `#ed8936` |
| Accent Hover   | Bright Orange   | `#dd6b20` |
| Background     | Off White       | `#fafafa` |
| Surface        | Pure White      | `#ffffff` |
| Text Primary   | Charcoal        | `#1a202c` |
| Text Secondary | Gray            | `#4a5568` |
| Border         | Light Gray      | `#e2e8f0` |
| Success        | Green           | `#38a169` |

#### Typography

- **Headings**: "Playfair Display", serif - elegant, trustworthy
- **Body**: "Source Sans Pro", sans-serif - readable, modern
- **Vietnamese Font**: "Be Vietnam Pro" for optimal Vietnamese rendering

| Element | Size (Desktop) | Size (Mobile) | Weight |
| ------- | -------------- | ------------- | ------ |
| H1      | 56px           | 36px          | 700    |
| H2      | 42px           | 28px          | 700    |
| H3      | 24px           | 20px          | 600    |
| Body    | 18px           | 16px          | 400    |
| Small   | 14px           | 14px          | 400    |

#### Spacing System

- Base unit: 8px
- Section padding: 80px vertical (48px mobile)
- Container max-width: 1200px
- Card padding: 32px
- Gap between elements: 24px

#### Visual Effects

- **Cards**: 0 4px 20px rgba(26, 54, 93, 0.08) shadow
- **Buttons**: 0 4px 14px rgba(237, 137, 54, 0.4) shadow on hover
- **Transitions**: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Scroll animations**: fade-up with 50px offset, staggered 100ms delay

### Components

#### Header

- Logo (text-based: "WPDeveloper")
- Navigation links (smooth scroll)
- CTA button: "Liên hệ ngay" (Contact Now)
- Mobile: Hamburger menu

#### Hero Section

- Large headline with gradient text accent
- Subheadline explaining value
- Two CTAs: Primary (orange), Secondary (outline)
- Floating code snippet decoration
- Scroll indicator

#### Services Cards

- Icon (SVG)
- Title
- Description
- Price range indicator
- Hover: lift + border accent

#### Portfolio Items

- Thumbnail image placeholder (gradient)
- Project name
- Category tag
- Hover: overlay with "Xem chi tiết" (View Details)

#### Testimonial Cards

- Avatar placeholder (initials)
- Quote text
- Author name + company
- Star rating (5 stars)

#### Process Timeline

- Numbered steps
- Icon per step
- Title + description
- Vertical line connector
- Alternating layout on desktop

#### Pricing Tables

- 3 tiers: Cơ bản (Basic), Tiêu chuẩn (Standard - Featured), Cao cấp (Premium)
- Price in VND
- Feature list with checkmarks
- CTA button per tier
- Featured tier: accent border + "Phổ biến nhất" badge

#### FAQ Accordion

- Question with toggle icon
- Expandable answer
- Smooth height transition

#### CTA Banner

- Gradient background (primary to primary-light)
- Compelling headline
- Button

#### Footer

- Logo + tagline
- Services list
- Contact info (phone, email, Zalo)
- Social links (Facebook, Zalo, YouTube)
- Copyright

---

## 3. Functionality Specification

### Core Features

1. **Smooth Scroll Navigation**: Click nav links → smooth scroll to section
2. **Sticky Header**: Header becomes solid background on scroll (after 100px)
3. **Mobile Menu**: Hamburger toggle with slide-in menu
4. **FAQ Accordion**: Click to expand/collapse with animation
5. **Scroll Animations**: Elements fade in on scroll into view
6. **Pricing Toggle**: Optional monthly/yearly toggle (yearly shows discount)
7. **Portfolio Carousel**: Horizontal scroll on mobile with snap points

### User Interactions

| Element        | Interaction     | Result                           |
| -------------- | --------------- | -------------------------------- |
| Nav link       | Click           | Smooth scroll to section         |
| CTA button     | Click           | Scroll to Contact section        |
| FAQ question   | Click           | Toggle answer visibility         |
| Pricing toggle | Click           | Switch prices (monthly ↔ yearly) |
| Mobile menu    | Click hamburger | Toggle menu visibility           |
| Portfolio item | Hover           | Show overlay                     |

### Data Handling

- All content is static/hardcoded
- No backend required
- Contact via: phone, zalo, email (mailto links)

### Edge Cases

- Long text in cards: truncate with ellipsis
- Images fail to load: show gradient placeholder
- JavaScript disabled: basic layout still works

---

## 4. Acceptance Criteria

### Visual Checkpoints

- [ ] Header is fixed and changes background on scroll
- [ ] Hero section fills viewport with clear CTAs
- [ ] Services display in 3-column grid on desktop
- [ ] Portfolio shows work samples
- [ ] Testimonials display client feedback
- [ ] Process shows 4-step timeline
- [ ] Pricing shows 3 tiers with featured option
- [ ] FAQ has working accordion
- [ ] CTA section is prominent before footer
- [ ] Footer contains all contact info
- [ ] Mobile menu works on small screens
- [ ] All animations are smooth

### Functional Checkpoints

- [ ] All navigation links scroll to correct sections
- [ ] Mobile hamburger menu toggles correctly
- [ ] FAQ accordion expands/collapses
- [ ] Scroll animations trigger on viewport entry
- [ ] Page is responsive across all breakpoints

### Content (Vietnamese)

All content must be in natural Vietnamese:

- Hero: "WordPress Developer chuyên nghiệp cho doanh nghiệp Việt Nam"
- Services: WordPress development, Theme customization, Plugin development, SEO & Performance
- Pricing in VND (₫)
- Contact methods: Phone, Zalo, Email

---

## 5. Technical Implementation

- Single HTML file with embedded CSS and JavaScript
- No frameworks - vanilla HTML/CSS/JS
- Google Fonts: Playfair Display, Source Sans Pro, Be Vietnam Pro
- All icons as inline SVG
- CSS custom properties for theming
- Intersection Observer for scroll animations

Stage A: complete
Stage B: complete
Stage C: complete
verify: pass
review: pass
review-codebase --quick: pass
