# Trimukha Financial Services - Gold Buying Website

A complete, production-ready Next.js website for Trimukha Financial Services Private Limited, a gold-buying financial service offering instant cash for gold across Telangana.

## 🌟 Features

### Complete Implementation
- ✅ Sticky header with company logo and contact information
- ✅ Hero section with SEO-optimized headlines
- ✅ How It Works section (4-step process)
- ✅ Location-based SEO sections (7 locations)
- ✅ Benefits/Trust indicators section
- ✅ High-quality image gallery
- ✅ Contact/Lead form with success message
- ✅ Google Maps integration
- ✅ FAQ section with accordion
- ✅ Professional footer with disclaimer

### SEO Optimization
- ✅ Comprehensive metadata with all target keywords
- ✅ JSON-LD schema markup (FinancialService type)
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card metadata
- ✅ Proper heading hierarchy (H1, H2, H3)
- ✅ Location-specific keywords in content
- ✅ Alt text for all images
- ✅ Semantic HTML structure

### Target Keywords
- gold buyers near me
- gold buyers in mancherial
- gold buyers in ntpc
- gold buyers in mandamarri
- gold buyers in bellampalli
- gold buyers in kaghaznagar
- gold buyers in peddapalli
- gold buyers in godavarikhani

### Design & UX
- ✅ Gold + Black theme
- ✅ Fully responsive (mobile-first)
- ✅ Modern, professional UI
- ✅ Smooth animations and transitions
- ✅ Clear call-to-action buttons
- ✅ Fast loading with optimized images

### Technical Stack
- **Framework**: Next.js 13.5.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Images**: Next.js Image component with Pexels stock photos

## 📍 Service Locations

- **Mancherial** - Complete gold buying services
- **NTPC** - Instant cash for gold
- **Mandamarri** - Best gold buying rates
- **Bellampalli** - Trusted gold buyers
- **Kaghaznagar** - Professional gold evaluation
- **Peddapalli** - Safe gold transactions
- **Godavarikhani** - Main office location (Peddapalli District, Telangana 505209)

## 📱 Contact Information

- **Business Name**: Trimukha Financial Services Private Limited
- **Contact Person**: Tippani Mallesh
- **Phone**: +91 9989872527
- **Location**: Godavarikhani, Peddapalli District, Telangana 505209
- **WhatsApp**: [Click to Chat](https://wa.me/919989872527?text=I%20want%20to%20sell%20my%20gold)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

The build output will be in the `out` directory (static export).

### Deploy

This is a static export and can be deployed to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

## 📄 Page Sections

### 1. Header (Sticky)
- Company logo with gold gradient
- Business name
- Contact person name
- Location indicator
- Call and WhatsApp buttons

### 2. Hero Section
- Large headline with "Gold Buyers Near Me"
- Subheadline with all service locations
- Two prominent CTAs (Call & WhatsApp)
- High-quality images of gold jewelry and cash

### 3. How It Works
- 4-step process cards
- Icons for each step
- Clear descriptions

### 4. Location Sections
Each location has:
- Dedicated H2 heading
- SEO-optimized description (100+ words)
- Call and WhatsApp buttons
- MapPin icon

### 5. Why Choose Us
6 benefit cards:
- Instant Cash Payment
- Best Market Prices
- Safe & Transparent
- Financial Expertise
- Accurate Evaluation
- Doorstep Service

### 6. Image Gallery
4 high-quality images:
- Gold jewelry
- Cash payment
- Weighing scale
- Happy customers

### 7. Contact Form
Fields:
- Full Name (required)
- Phone Number (required)
- Location (required)
- Type of Gold
- Weight estimate
- Success message on submission

### 8. Google Map
- Embedded iframe
- Shows Godavarikhani, Telangana 505209
- Responsive design
- Gold border styling

### 9. FAQ Section
6 common questions:
- Pricing determination
- Instant payment
- Safety
- Required documents
- Broken jewelry acceptance
- Home visit service

### 10. Footer
- Company branding
- Contact details
- Quick action buttons
- Legal disclaimer
- Copyright notice

## 🎨 Design System

### Colors
- **Primary Gold**: #d97706 (yellow-600)
- **Secondary Gold**: #fbbf24 (yellow-400)
- **Black**: #000000
- **Dark Gray**: #1f2937 (gray-900)
- **White**: #ffffff

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, large sizes (4xl-6xl)
- **Body**: Regular, readable (base-xl)

### Spacing
- **Sections**: py-20 (80px vertical padding)
- **Container**: max-width with responsive padding
- **Cards**: p-6 to p-8

## 🔍 SEO Implementation

### Metadata
- Comprehensive title (70 characters)
- Detailed description (155 characters)
- All target keywords included
- Proper meta tags for social sharing

### Schema Markup
```json
{
  "@type": "FinancialService",
  "name": "Trimukha Financial Services Private Limited",
  "address": {...},
  "geo": {...},
  "areaServed": [7 cities],
  "hasOfferCatalog": {...}
}
```

### Image Optimization
- Next.js Image component
- Lazy loading
- Proper alt text with keywords
- High-quality Pexels stock photos

### Performance
- Static generation (SSG)
- Optimized assets
- Minimal JavaScript
- Fast page load

## 📱 Responsive Design

- **Mobile**: Single column, stacked layout
- **Tablet**: 2-column grids
- **Desktop**: 3-4 column grids
- **Breakpoints**: sm, md, lg (Tailwind defaults)

## 🔗 External Integrations

### Google Maps
- Embedded iframe
- Location: Godavarikhani, Telangana
- Responsive container

### WhatsApp
- Direct link with pre-filled message
- Opens in new tab
- Mobile-optimized

### Phone Calls
- tel: protocol for direct calls
- Click-to-call functionality

## 📊 Analytics Ready

The site is ready for:
- Google Analytics
- Facebook Pixel
- Google Tag Manager
- Any tracking scripts

Simply add the scripts to `app/layout.tsx`.

## ⚡ Performance Optimizations

- Static export (no server needed)
- Image optimization with Next.js
- CSS purging with Tailwind
- Minimal bundle size
- Fast First Contentful Paint (FCP)

## 🛡️ Security

- No sensitive data in client code
- Form validation
- Safe external links (rel attributes)
- XSS prevention

## 📝 Content Management

All content is in:
- `app/page.tsx` - Main page component
- `app/layout.tsx` - Metadata and SEO

To update:
1. Edit the text directly in the component
2. Update metadata in layout.tsx
3. Rebuild and redeploy

## 🎯 Call-to-Actions

Every section has clear CTAs:
- Call Now buttons (green)
- WhatsApp buttons (green)
- Prominent placement
- Mobile-optimized

## 📞 Lead Generation

The contact form captures:
- Customer name
- Phone number
- Location
- Gold type
- Weight estimate

Form shows success message but doesn't submit to backend (add backend integration as needed).

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📦 Production Checklist

Before going live:
- [ ] Update metadataBase URL in layout.tsx
- [ ] Add Google Analytics tracking ID
- [ ] Replace Google verification code
- [ ] Test all phone/WhatsApp links
- [ ] Verify Google Maps location
- [ ] Check all images load properly
- [ ] Test form submission
- [ ] Mobile testing
- [ ] SEO audit
- [ ] Performance audit

## 🤝 Support

For questions or support:
- Contact: Tippani Mallesh
- Phone: +91 9989872527
- WhatsApp: https://wa.me/919989872527

## 📄 License

© 2025 Trimukha Financial Services Private Limited. All rights reserved.

---

**Built with Next.js, TypeScript, and Tailwind CSS**
