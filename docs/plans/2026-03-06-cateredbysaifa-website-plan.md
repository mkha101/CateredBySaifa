# CateredBySaifa Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a single-page, warm and homey marketing/portfolio website for a catering business using React + Tailwind CSS.

**Architecture:** Single-page app (Vite + React) with smooth-scroll anchor navigation. Each section is its own component. No routing. Event photos served from `/public/EventPhotos/`.

**Tech Stack:** React 18, Vite, Tailwind CSS v3, Google Fonts (Playfair Display + Inter)

---

### Task 1: Project Setup

**Files:**
- Create: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/index.css`, `src/main.jsx`, `src/App.jsx`

**Step 1: Initialize Vite + React project**

Run from `/Users/muzamilkhan/Desktop/WebDev/CateredBySaifa`:
```bash
npm create vite@latest . -- --template react
```
When prompted about existing files, select "Ignore files and continue".

**Step 2: Install dependencies**

```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Step 3: Configure Tailwind**

Edit `tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        terracotta: '#C4622D',
        brown: '#3B2A1A',
        'brown-light': '#6B4A2A',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Step 4: Set up global CSS**

Replace `src/index.css` entirely with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');

html {
  scroll-behavior: smooth;
}

body {
  background-color: #FAF7F2;
  color: #3B2A1A;
  font-family: 'Inter', sans-serif;
}
```

**Step 5: Clear App.jsx to a minimal shell**

Replace `src/App.jsx` with:
```jsx
function App() {
  return (
    <div>
      <p>CateredBySaifa — coming soon</p>
    </div>
  )
}

export default App
```

**Step 6: Verify dev server starts**

```bash
npm run dev
```
Expected: Server starts at `http://localhost:5173`, browser shows "CateredBySaifa — coming soon".

**Step 7: Move event photos to public directory**

The photos are already at `EventPhotos/`. Copy them into `public/`:
```bash
mkdir -p public/EventPhotos
cp EventPhotos/*.JPG public/EventPhotos/
```

**Step 8: Initialize git and commit**

```bash
git init
git add .
git commit -m "feat: initialize Vite + React + Tailwind project"
```

---

### Task 2: Navbar Component

**Files:**
- Create: `src/components/Navbar.jsx`
- Modify: `src/App.jsx`

**Step 1: Create Navbar component**

Create `src/components/Navbar.jsx`:
```jsx
export default function Navbar() {
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-sm border-b border-brown/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-serif text-xl text-brown font-semibold tracking-wide">
          Catered by Saifa
        </span>
        <ul className="flex gap-8">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-sm font-medium text-brown-light hover:text-terracotta transition-colors duration-200"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
```

**Step 2: Add Navbar to App.jsx**

Replace `src/App.jsx` with:
```jsx
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
      <Navbar />
      <main className="pt-16">
        <p className="p-8">Sections coming soon...</p>
      </main>
    </div>
  )
}

export default App
```

**Step 3: Verify in browser**

Run `npm run dev`. Expected: sticky navbar with "Catered by Saifa" on left and 4 nav links on right, terracotta hover effect.

**Step 4: Commit**

```bash
git add src/components/Navbar.jsx src/App.jsx
git commit -m "feat: add sticky navbar with smooth-scroll links"
```

---

### Task 3: Hero Section

**Files:**
- Create: `src/components/Hero.jsx`
- Modify: `src/App.jsx`

**Step 1: Create Hero component**

Create `src/components/Hero.jsx`:
```jsx
export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage: 'url(/EventPhotos/IMG_9664.JPG)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Warm overlay */}
      <div className="absolute inset-0 bg-brown/55" />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '150px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl px-6">
        <p className="text-cream/80 text-sm uppercase tracking-widest mb-4 font-medium">
          Homemade with love
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-cream leading-tight mb-6">
          Food that feels like home
        </h1>
        <p className="text-cream/85 text-lg mb-10 leading-relaxed">
          From intimate gatherings to grand celebrations, we bring warmth and flavor to every table.
        </p>
        <a
          href="#contact"
          className="inline-block bg-terracotta text-cream px-8 py-4 rounded-full font-medium text-sm tracking-wide hover:bg-terracotta/90 transition-colors duration-200"
        >
          Get in Touch
        </a>
      </div>
    </section>
  )
}
```

**Step 2: Add Hero to App.jsx**

```jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <p className="p-8">More sections coming...</p>
      </main>
    </div>
  )
}

export default App
```

**Step 3: Verify in browser**

Expected: Full-viewport hero with event photo background, warm brown overlay, headline, tagline, and terracotta CTA button.

**Step 4: Commit**

```bash
git add src/components/Hero.jsx src/App.jsx
git commit -m "feat: add full-viewport hero section with event photo background"
```

---

### Task 4: About Section

**Files:**
- Create: `src/components/About.jsx`
- Modify: `src/App.jsx`

**Step 1: Create About component**

Create `src/components/About.jsx`:
```jsx
export default function About() {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="/EventPhotos/IMG_9506.JPG"
              alt="Saifa preparing a meal"
              className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
              loading="lazy"
            />
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-terracotta/30 rounded-2xl -z-10" />
          </div>

          {/* Text */}
          <div>
            <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl text-brown leading-snug mb-6">
              Cooking made with care, served with heart
            </h2>
            <p className="text-brown-light leading-relaxed mb-5">
              Hi, I'm Saifa — and food has always been my love language. Growing up, every celebration, every gathering, every quiet evening was marked by the aromas coming from our kitchen.
            </p>
            <p className="text-brown-light leading-relaxed mb-5">
              Catered by Saifa was born from a simple belief: that great food brings people together. Whether it's a wedding reception, a corporate lunch, or a backyard birthday party, I pour the same care into every dish as I would for my own family.
            </p>
            <p className="text-brown-light leading-relaxed">
              Every menu is thoughtfully crafted, every detail considered — because your moments deserve nothing less.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Step 2: Add About to App.jsx**

```jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <p className="p-8">More sections coming...</p>
      </main>
    </div>
  )
}

export default App
```

**Step 3: Verify in browser**

Expected: Two-column layout with photo + decorative border offset on left, story text on right.

**Step 4: Commit**

```bash
git add src/components/About.jsx src/App.jsx
git commit -m "feat: add about section with two-column layout"
```

---

### Task 5: Gallery + Lightbox

**Files:**
- Create: `src/components/Gallery.jsx`
- Create: `src/components/Lightbox.jsx`
- Modify: `src/App.jsx`

**Step 1: Create Lightbox component**

Create `src/components/Lightbox.jsx`:
```jsx
import { useEffect } from 'react'

export default function Lightbox({ src, alt, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 bg-brown/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-6 text-cream text-3xl font-light hover:text-terracotta transition-colors"
        onClick={onClose}
        aria-label="Close"
      >
        &times;
      </button>
      <img
        src={src}
        alt={alt}
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}
```

**Step 2: Create Gallery component**

Create `src/components/Gallery.jsx`:
```jsx
import { useState } from 'react'
import Lightbox from './Lightbox'

const photos = [
  { src: '/EventPhotos/IMG_9664.JPG', alt: 'Catering event spread' },
  { src: '/EventPhotos/IMG_9506.JPG', alt: 'Event food presentation' },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="py-24 bg-[#F3EDE4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-3">
            Our Work
          </p>
          <h2 className="font-serif text-4xl text-brown">
            A taste of what we do
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <button
              key={i}
              className="overflow-hidden rounded-xl group focus:outline-none focus:ring-2 focus:ring-terracotta"
              onClick={() => setSelected(photo)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <Lightbox
          src={selected.src}
          alt={selected.alt}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}
```

**Step 3: Add Gallery to App.jsx**

```jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <p className="p-8">More sections coming...</p>
      </main>
    </div>
  )
}

export default App
```

**Step 4: Verify in browser**

Expected: Grid of event photos on a slightly darker cream background. Click a photo — lightbox opens. Press Escape or click outside — lightbox closes.

**Step 5: Commit**

```bash
git add src/components/Gallery.jsx src/components/Lightbox.jsx src/App.jsx
git commit -m "feat: add photo gallery with lightbox modal"
```

---

### Task 6: Testimonials Section

**Files:**
- Create: `src/components/Testimonials.jsx`
- Modify: `src/App.jsx`

**Step 1: Create Testimonials component**

Create `src/components/Testimonials.jsx`:
```jsx
const testimonials = [
  {
    quote: "Saifa catered our wedding and every single guest was raving about the food. The flavors were incredible and everything was served with such warmth.",
    name: "Aisha & Omar",
    event: "Wedding Reception",
  },
  {
    quote: "We hired Catered by Saifa for our company lunch and it was the best decision. Professional, delicious, and the team made everyone feel at home.",
    name: "Sarah M.",
    event: "Corporate Lunch",
  },
  {
    quote: "From the first tasting to the last bite at the party, Saifa was incredible. She truly cares about the food and the people she's feeding.",
    name: "Fatima K.",
    event: "Birthday Celebration",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-3">
            Kind Words
          </p>
          <h2 className="font-serif text-4xl text-brown">
            What our guests say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ quote, name, event }, i) => (
            <div
              key={i}
              className="bg-[#F3EDE4] rounded-2xl p-8 flex flex-col gap-6"
            >
              {/* Quote mark */}
              <span className="font-serif text-5xl text-terracotta/40 leading-none">&ldquo;</span>
              <p className="text-brown-light leading-relaxed flex-1 -mt-4">
                {quote}
              </p>
              <div className="border-t border-brown/10 pt-4">
                <p className="font-semibold text-brown text-sm">{name}</p>
                <p className="text-terracotta text-xs uppercase tracking-wide mt-1">{event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Step 2: Add Testimonials to App.jsx**

```jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Testimonials />
        <p className="p-8">Contact coming...</p>
      </main>
    </div>
  )
}

export default App
```

**Step 3: Verify in browser**

Expected: Three warm cards with large decorative quote marks, quote text, name, and event type.

**Step 4: Commit**

```bash
git add src/components/Testimonials.jsx src/App.jsx
git commit -m "feat: add testimonials section with quote cards"
```

---

### Task 7: Contact Section

**Files:**
- Create: `src/components/Contact.jsx`
- Modify: `src/App.jsx`

**Step 1: Create Contact component**

Create `src/components/Contact.jsx`:
```jsx
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', eventType: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Wire to Formspree or EmailJS in future iteration
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-[#F3EDE4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-3">
            Let's Connect
          </p>
          <h2 className="font-serif text-4xl text-brown">
            Book your event
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl text-brown mb-6">Get in touch</h3>
            <div className="space-y-5 text-brown-light">
              <div>
                <p className="text-xs uppercase tracking-widest text-terracotta font-medium mb-1">Email</p>
                <a href="mailto:hello@cateredbysaifa.com" className="hover:text-terracotta transition-colors">
                  hello@cateredbysaifa.com
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-terracotta font-medium mb-1">Phone</p>
                <a href="tel:+15550000000" className="hover:text-terracotta transition-colors">
                  (555) 000-0000
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-terracotta font-medium mb-1">Instagram</p>
                <a
                  href="https://instagram.com/cateredbysaifa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                >
                  @cateredbysaifa
                </a>
              </div>
            </div>

            <div className="mt-10 p-6 bg-cream rounded-2xl border border-brown/10">
              <p className="font-serif text-lg text-brown mb-2">Based in the DMV area</p>
              <p className="text-brown-light text-sm leading-relaxed">
                Serving DC, Maryland, and Virginia. Available for travel for special events — reach out to discuss your needs.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div>
            {submitted ? (
              <div className="bg-cream rounded-2xl p-10 text-center border border-brown/10">
                <p className="font-serif text-2xl text-brown mb-3">Thank you!</p>
                <p className="text-brown-light">We'll be in touch soon to discuss your event.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown placeholder-brown/30 focus:outline-none focus:border-terracotta transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown placeholder-brown/30 focus:outline-none focus:border-terracotta transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Event Type
                  </label>
                  <select
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                    required
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown focus:outline-none focus:border-terracotta transition-colors"
                  >
                    <option value="" disabled>Select event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="birthday">Birthday / Celebration</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your event — date, number of guests, any dietary needs..."
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown placeholder-brown/30 focus:outline-none focus:border-terracotta transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-terracotta text-cream py-4 rounded-xl font-medium tracking-wide hover:bg-terracotta/90 transition-colors duration-200"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Step 2: Add Contact to App.jsx**

```jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
    </div>
  )
}

export default App
```

**Step 3: Verify in browser**

Expected: Two-column layout with contact details on left, form on right. Submit the form — see the thank-you message.

**Step 4: Commit**

```bash
git add src/components/Contact.jsx src/App.jsx
git commit -m "feat: add contact section with inquiry form and contact details"
```

---

### Task 8: Footer

**Files:**
- Create: `src/components/Footer.jsx`
- Modify: `src/App.jsx`

**Step 1: Create Footer component**

Create `src/components/Footer.jsx`:
```jsx
export default function Footer() {
  return (
    <footer className="bg-brown text-cream py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-serif text-lg">Catered by Saifa</p>
          <p className="text-cream/60 text-sm mt-1">Food that feels like home.</p>
        </div>
        <div className="flex gap-6 text-sm text-cream/60">
          <a
            href="https://instagram.com/cateredbysaifa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta transition-colors"
          >
            Instagram
          </a>
          <a href="mailto:hello@cateredbysaifa.com" className="hover:text-terracotta transition-colors">
            Email
          </a>
          <a href="tel:+15550000000" className="hover:text-terracotta transition-colors">
            Phone
          </a>
        </div>
        <p className="text-cream/40 text-xs">
          &copy; {new Date().getFullYear()} Catered by Saifa. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
```

**Step 2: Add Footer to App.jsx**

```jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
```

**Step 3: Verify in browser**

Expected: Dark brown footer with business name, tagline, social/contact links, and copyright.

**Step 4: Commit**

```bash
git add src/components/Footer.jsx src/App.jsx
git commit -m "feat: add footer with contact links and copyright"
```

---

### Task 9: Final Polish & Build Verification

**Step 1: Check responsive layout**

Open browser DevTools, test at:
- Mobile: 375px width
- Tablet: 768px width
- Desktop: 1280px width

Fix any layout issues using Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`).

**Step 2: Verify all anchor links**

Click each nav link and confirm smooth scroll lands on the correct section.

**Step 3: Run production build**

```bash
npm run build
```
Expected: Build completes with no errors. Output in `dist/`.

**Step 4: Preview production build**

```bash
npm run preview
```
Expected: Site works correctly at the preview URL.

**Step 5: Final commit**

```bash
git add -A
git commit -m "feat: complete CateredBySaifa marketing site"
```

---

## Notes for Implementer

- **Real contact details:** The email, phone, and Instagram handle in Contact.jsx and Footer.jsx are placeholders — update them with Saifa's actual information.
- **More photos:** Only 2 event photos exist currently. As more are added to `public/EventPhotos/`, add them to the `photos` array in `Gallery.jsx`.
- **Form backend:** The contact form currently shows a thank-you message on submit but doesn't send data anywhere. To wire it up, sign up for [Formspree](https://formspree.io) and replace the `handleSubmit` function with a `fetch` POST to your Formspree endpoint.
- **Testimonials:** The 3 testimonials in `Testimonials.jsx` are placeholder text — replace with real client quotes.
