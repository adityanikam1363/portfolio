# Luxe Portfolio

Create a modern, premium, fully responsive personal portfolio website with smooth animations and a luxurious UI. The website should look like it was designed by a top UI/UX designer. Use React + Vite + Tailwind CSS + Framer Motion. The design should be clean, minimal, and visually impressive with glassmorphism, gradients, and glowing effects.

Color Theme

Primary / accent: #54C99A

Secondary: #D6B66C

Additional accent: #E58B68

Background: Dark (#111B18)

 Cards: Glassmorphism with blur

 Text: White and light gray

Landing Page (Hero Section)

Create a full-screen animated hero section with:

 Large animated profile image

 Animated background particles

 Floating gradient blobs

 Name in large bold typography

 Typing animation

Example:

Hi, I'm Aditya Nikam

Typing:

 Frontend Developer

 React Developer

 Java Programmer

 Problem Solver

 UI Designer

Buttons

 Download Resume

 View Projects

 Contact Me

Add social icons

 GitHub

 LinkedIn

 Instagram

 Email

Hover animations on every button.

About Section

Beautiful split layout.

Left

 Large image

Right

Animated cards showing

 Education

 Experience

 Skills

 Interests

Add animated counters

Projects Completed

20+

Hackathons

10+

Technologies

25+

Experience

2+ Years

Skills Section

Create beautiful animated skill cards.

Frontend

 HTML

 CSS

 JavaScript

 TypeScript

 React

 Next.js

 Tailwind CSS

 Bootstrap

Backend

 Node.js

 Express.js

 FastAPI

Programming

 Java

 Python

 C

 SQL

Database

 MySQL

 MongoDB

 Supabase

Tools

 Git

 GitHub

 VS Code

 Docker

 Figma

Display each skill with

 Animated icon

 Progress bar

 Percentage

 Hover glow effect

Projects Section

Create premium project cards.

Each project contains

 Large image

 Project title

 Short description

 Technology badges

 GitHub button

 Live Demo button

Include these projects

Smart Bharat

AI-powered citizen service platform

Tech

React
TypeScript
Tailwind
Gemini API

Blood & Plasma Donor System

Tech

React
Node.js
MongoDB

FitBuddy AI

AI Fitness Assistant

Tech

React
FastAPI
Gemini API

Smart Home Automation

IoT Project

Tech

ESP32
Arduino

Hover effects

 Scale

 Glow

 3D tilt

 Animated border

Experience Timeline

Vertical animated timeline.

Include

 Education

 Internship

 Projects

 Achievements

Animate while scrolling.

Certificates Section

Beautiful carousel.

Cards

 Google

 Microsoft

 Coursera

 Udemy

Each certificate opens in a modal.

Achievements Section

Animated achievement cards.

Examples

🏆 Hackathon Winner

🥇 Coding Competition

🎖️ Open Source Contributor

⭐ Top Performer

Services Section

Display premium cards.

Frontend Development

UI Design

Website Development

Responsive Design

API Integration

React Development

Testimonials

Glassmorphism testimonial slider.

Auto sliding.

Contact Section

Beautiful contact form with validation.

Fields

 Name

 Email

 Subject

 Message

Add

Google Map

Social Icons

Contact Information

Footer

Animated footer with

Quick Links

Social Icons

Copyright

Back to Top button

Animations

Use Framer Motion everywhere.

Include

 Fade In

 Slide Up

 Scale

 Floating animation

 Rotating gradient circles

 Cursor glow

 Smooth scrolling

 Mouse parallax

 Text reveal

 Card tilt

 Hover zoom

 Loading animation

 Page transitions

Extra Features

Dark/Light Mode

Custom Cursor

Animated Background

Scroll Progress Bar

Scroll To Top

Particle Background

Glass Navigation Bar

Sticky Navbar

Theme Switch

Typing Effect

Lazy Loading

Project Filtering

Search Projects

Project Modal

Resume Download

SEO Optimized

Fast Performance

Fully Responsive

Fonts

Headings

Poppins

Body

Inter

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/97a85a04-63cf-4dae-b074-a708539e1554).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Contact form email

The contact form sends messages through the existing server-side Resend
integration. Copy `.env.example` to `.env` and configure:

```env
RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM_EMAIL="Portfolio <contact@your-verified-domain.com>"
CONTACT_EMAIL=nikama235@gmail.com
```

`CONTACT_EMAIL` is the fixed recipient; visitors cannot choose it. Verify the
domain used by `RESEND_FROM_EMAIL` in Resend before sending. A personal Gmail
address is not a verified sending domain, so use an address on a domain you
control and have verified with Resend. Keep the API key server-side and never
use a `VITE_` prefix for it.

The server validates and trims submissions, rejects the hidden spam-trap field,
and applies a per-IP limit of five messages per 15 minutes per server instance.
The in-memory limit is best-effort on serverless deployments; use a shared
rate-limit store if you need a global limit across concurrent instances.

### Test locally

1. Add the three variables above to `.env`.
2. Run `npm run dev` and open the local URL printed by Vite.
3. Submit empty/invalid fields to check client validation.
4. Submit a valid message to verify delivery; use only after setting a valid
   Resend API key and verified sender domain. A missing/invalid configuration
   shows an error rather than a false success.

### Deploy to Vercel

In **Project Settings → Environment Variables**, add `RESEND_API_KEY`,
`RESEND_FROM_EMAIL`, and `CONTACT_EMAIL` for each required environment. Set
`RESEND_FROM_EMAIL` to an address on your verified Resend domain and
`CONTACT_EMAIL` to `nikama235@gmail.com`, then redeploy so the server receives
the values. Deploy using the Vercel Git integration or the Vercel CLI (`vercel`
followed by `vercel --prod`). The existing Vite/Nitro setup auto-detects Vercel
during Vercel builds; do not force the Cloudflare preset there.
