# WPDeveloper Vietnam Landing Page

Modern, responsive Vietnamese landing page for solo WordPress developer services. Built with vanilla HTML, CSS, and JavaScript — no frameworks required.

## Features

- ✨ **Fully Responsive** — Mobile, tablet, and desktop optimized
- 🇻🇳 **Vietnamese Language** — Native content for local market
- 🎯 **Smooth Navigation** — Scroll navigation with active section highlighting
- 📱 **Mobile-First Design** — Hamburger menu with smooth transitions
- 🎨 **Scroll Animations** — Fade-in effects triggered by Intersection Observer
- 📌 **Sticky Header** — Dynamic state changes on scroll
- 💼 **Portfolio Showcase** — Grid layout with hover effects
- 💰 **Premium Pricing Table** — Featured tier with clear CTAs
- ⭐ **Client Testimonials** — Star ratings and social proof
- ❓ **Interactive FAQ** — Accordion with smooth animations
- 🔄 **4-Step Process Timeline** — Visual service workflow
- 🎯 **Conversion-Focused** — Multiple strategically placed CTAs

## Tech Stack

- **HTML5** — Semantic markup for accessibility and SEO
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** — Intersection Observer, smooth scroll, DOM manipulation
- **Typography** — Google Fonts (Playfair Display, Be Vietnam Pro, Source Sans Pro)

## Project Structure

```
wordpress-landing/
├── index.html    # Main landing page
├── styles.css    # Complete stylesheet with CSS custom properties
├── script.js     # Interactive features and animations
├── SPEC.md       # Comprehensive design specification
└── README.md     # This file
```

## Getting Started

### Quick Preview

Open `index.html` directly in your browser, or use a local server:

```bash
# Using npx serve (no installation required)
npx serve .

# Using live-server for auto-reload during development
npx live-server

# Using Python's built-in server
python -m http.server 8000
```

### No Build Step Required

This is a static site with zero dependencies. No npm install, no build process, no compilation needed.

## Page Sections

| Section          | Description                                     |
| ---------------- | ----------------------------------------------- |
| **Hero**         | Eye-catching introduction with primary CTA      |
| **Services**     | Core WordPress development services offered     |
| **Portfolio**    | Showcase of completed projects with grid layout |
| **Testimonials** | Client reviews with star ratings                |
| **Process**      | 4-step service workflow timeline                |
| **Pricing**      | Three-tier pricing table with featured option   |
| **FAQ**          | Common questions with accordion interface       |
| **CTA**          | Final conversion section with contact prompt    |
| **Footer**       | Site links, social media, copyright information |

## Color Palette

| Color      | Hex Code  | Usage                          |
| ---------- | --------- | ------------------------------ |
| Primary    | `#1a365d` | Headers, buttons, key elements |
| Accent     | `#ed8936` | CTAs, highlights, hover states |
| Background | `#fafafa` | Page background, sections      |
| Text       | `#1a202c` | Body copy, paragraphs          |

## Customization

### Colors

Edit CSS custom properties in `styles.css`:

```css
:root {
  --primary-color: #1a365d;
  --accent-color: #ed8936;
  --bg-color: #fafafa;
  --text-color: #1a202c;
}
```

### Content

All content is in `index.html`. Edit directly:

- Hero headline and tagline
- Service descriptions
- Portfolio project details
- Testimonial quotes
- Pricing tier features
- FAQ questions and answers
- Contact information

### Typography

Modify font families in `styles.css`:

```css
--font-display: "Playfair Display", serif;
--font-primary: "Be Vietnam Pro", sans-serif;
--font-body: "Source Sans Pro", sans-serif;
```

To use different Google Fonts, update the `<link>` in `index.html` and the CSS custom properties.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- No external dependencies or frameworks
- Minimal JavaScript (~3KB)
- CSS-only animations
- Optimized for Core Web Vitals
- Fast initial load time

## Development

### Structure Guidelines

- **Semantic HTML** — Use appropriate HTML5 elements
- **BEM Naming** — CSS classes follow Block Element Modifier pattern
- **Mobile-First** — Base styles for mobile, media queries for larger screens
- **Progressive Enhancement** — Works without JavaScript, enhanced with it

### JavaScript Features

- Smooth scroll navigation
- Intersection Observer for scroll animations
- FAQ accordion toggle
- Mobile menu interaction
- Active navigation state tracking
- Sticky header state management

## Deployment

Deploy to any static hosting service:

- **Netlify** — Drag and drop the folder
- **Vercel** — `vercel --prod`
- **GitHub Pages** — Push to gh-pages branch
- **Cloudflare Pages** — Connect repository
- **Traditional Hosting** — Upload via FTP

## License

MIT License - feel free to use this template for your own projects.

---

**Built with ❤️ for the Vietnamese WordPress development community**
