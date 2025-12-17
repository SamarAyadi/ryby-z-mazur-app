# Ryby z Mazur - Bilingual Landing Page

## Project Overview
A bilingual (English/Polish) landing page for "Ryby z Mazur" - a premium traditional smoked fish brand from the Masurian Lake District. Features a modern, responsive design with full-width hero carousel, language switching, dark/light theme support, and a functional contact form.

## Tech Stack
- **Frontend**: React + Vite
- **Styling**: TailwindCSS + shadcn/ui
- **Animations**: Framer Motion
- **i18n**: react-i18next with browser language detection
- **Backend**: Express.js
- **Email**: Nodemailer (optional)
- **State Management**: TanStack Query

## Routes
- `/` - Auto-redirects to `/en` or `/pl` based on browser language or localStorage
- `/en` - English version of the landing page
- `/pl` - Polish version of the landing page

## API Endpoints
- `POST /api/contact` - Submit contact form message
  - Body: `{ name: string, email: string, message: string, language?: "en" | "pl" }`
  - Returns: `{ success: boolean, message: string, data?: { id: string } }`
- `GET /api/contact` - Retrieve all contact messages (admin)

## Features
1. **Bilingual Support**: Full English and Polish translations
2. **Language Detection**: Auto-detects browser language on first visit
3. **Language Persistence**: Stores language preference in localStorage
4. **Theme Support**: Light/dark mode toggle with system preference detection
5. **Responsive Design**: Mobile-first design with hamburger menu on mobile
6. **Smooth Scroll Navigation**: Section-based navigation with smooth scrolling
7. **Contact Form**: Full form validation with success/error states
8. **Email Notifications**: Optional email sending via Nodemailer
9. **SEO Ready**: Open Graph and Twitter Card meta tags

## Sections
1. **Hero**: Full-width carousel with 5 slides, navigation arrows, dots, autoplay, swipe support
2. **Products**: Grid of 6 smoked fish products with images and descriptions
3. **About**: Company heritage story with image and quality badges
4. **Contact**: Form with name, email, message fields and contact info
5. **Location**: Google Maps embed showing business location (Sędki 4B, 19-300 Ełk)
6. **Footer**: Navigation links, social media, newsletter signup

## Hero Carousel Features
- 6 slides with different background images (smokehouse, products)
- Navigation arrows (left/right)
- Clickable dot indicators
- Autoplay every 6 seconds (pauses on hover)
- Swipe support for mobile
- Keyboard navigation (left/right arrow keys)
- Accessible with ARIA labels

## Environment Variables (Optional)
For email notifications:
- `EMAIL_HOST` - SMTP server host
- `EMAIL_PORT` - SMTP server port (default: 587)
- `EMAIL_USER` - SMTP username
- `EMAIL_PASS` - SMTP password
- `EMAIL_TO` - Recipient email address

## Development
The app runs on port 5000 with hot reload enabled.
- Frontend served via Vite dev server
- Backend API routes at `/api/*`

## User Preferences
- Warm brown/beige color scheme for artisanal food aesthetic
- Playfair Display serif font for headings
- Inter sans-serif font for body text
- Clean, elegant design with generous whitespace
