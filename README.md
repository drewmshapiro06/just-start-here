# Just Start Shopify Theme

A modern, customizable Shopify theme built for the Just Start business kit and candy product sales.

## Features

- **Responsive Design** — Works perfectly on desktop, tablet, and mobile
- **Customizable Colors** — Easy color customization via Shopify theme editor
- **Drag-and-Drop Sections** — JSON-based theme 2.0 for easy customization
- **Product Grid** — Beautiful product display with filtering and sorting
- **Shopping Cart** — Fully functional cart management
- **Newsletter Integration** — Built-in email capture
- **SEO Optimized** — Fast-loading, search engine friendly
- **Accessibility** — WCAG compliant

## Installation

### Option 1: Via Shopify CLI (Recommended)

```bash
shopify theme push -d
```

### Option 2: Upload as ZIP

1. Zip the entire `just-start-theme` folder
2. Go to Shopify Admin > Online Store > Themes
3. Click "Upload theme" and select the ZIP file
4. Activate the theme

### Option 3: Manual Upload

1. Go to Shopify Admin > Online Store > Themes
2. Click "Add a theme"
3. Choose "Upload theme"
4. Upload this folder

## Customization

### Colors

Edit in Shopify Admin:
- Online Store > Themes > Customize > Color & Theme
- Primary Color (Brand Red): #D7263D
- Secondary Color (Berry Blue): #2A6F97
- Accent Color (Yellow): #F7B32B

### Typography

Change fonts in:
- Online Store > Themes > Customize > Typography
- Heading Font: Customize fonts
- Body Font: Customize fonts

### Sections

Add, remove, or reorder sections via drag-and-drop in the Shopify theme editor.

Available sections:
- Hero Banner
- Featured Products
- How It Works (4-step process)
- Product (single product)
- Testimonials
- Newsletter
- Header
- Footer

## File Structure

```
just-start-theme/
├── config/                 # Theme settings & configuration
│   └── settings_schema.json
├── layout/                 # Main HTML wrapper
│   └── theme.liquid
├── templates/              # Page templates (JSON-based)
│   ├── index.json
│   ├── product.json
│   └── collection.json
├── sections/               # Reusable page sections
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero.liquid
│   ├── featured-products.liquid
│   ├── how-it-works.liquid
│   └── product.liquid
├── snippets/               # Reusable partials
│   └── product-card.liquid
├── assets/                 # CSS, JS, images
│   ├── base.css
│   ├── index.js
│   └── img/
├── locales/                # Translations
│   └── en.json
└── README.md
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Liquid Variables & Filters

Key Shopify variables used:
- `{{ product }}` — Product data
- `{{ collection }}` — Collection data
- `{{ cart }}` — Shopping cart
- `{{ settings }}` — Theme settings
- `| img_url` — Image URL filter
- `| money` — Currency formatting

## Performance

- Optimized images for faster load times
- Lazy loading on product images
- Minimal CSS/JS bundle size
- Fast checkout process

## Support

For Shopify theme documentation:
https://shopify.dev/docs/themes

For theme customization help:
Contact Shopify support or hire a Shopify theme developer

## License

This theme is proprietary. All rights reserved.

## Changelog

### Version 1.0
- Initial theme release
- Core sections and functionality
- Mobile responsive design
- Theme 2.0 structure
