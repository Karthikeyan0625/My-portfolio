# Karthikeyan — Personal Portfolio

Premium personal portfolio for **M. Karthikeyan** (AI & Data Science Engineer). Built with Next.js 15, Tailwind CSS, Framer Motion and MongoDB.

## Tech Stack
- Next.js 15 (App Router) + React 18
- Tailwind CSS + shadcn/ui primitives
- Framer Motion (animations)
- MongoDB (contact form storage)
- Lucide React (icons)

## Quick Start

```bash
# 1. Install
yarn install

# 2. Set env vars
cp .env.example .env   # then edit
# Required:
#   MONGO_URL=mongodb://localhost:27017/portfolio
#   NEXT_PUBLIC_BASE_URL=http://localhost:3000

# 3. Run
yarn dev
# open http://localhost:3000
```

## Build for Production

```bash
yarn build
yarn start
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Import the repo on https://vercel.com/new
3. In Vercel → Project Settings → Environment Variables, add:
   - `MONGO_URL`  (use MongoDB Atlas connection string)
   - `NEXT_PUBLIC_BASE_URL`  (your Vercel domain, e.g. `https://yourname.vercel.app`)
4. Click Deploy. Done.

> Tip: For MongoDB, the free **MongoDB Atlas** tier works perfectly. Whitelist `0.0.0.0/0` for Vercel.

## Customize Your Content

All resume content lives in **one place**: the `DATA` object at the top of `app/page.js`. Edit values there to update:
- Name, title, tagline, summary
- Email, phone, LinkedIn, GitHub
- Stats, skills, projects, experience, education, certifications, achievements

Profile image URL and resume PDF URL are also constants at the top of `app/page.js`:
```js
const PROFILE_IMG = '...'
const RESUME_URL  = '...'
```
Replace them with your own (host your image and PDF anywhere — Cloudinary, S3, /public folder, etc.).

To use the `/public` folder instead: put `profile.jpg` and `resume.pdf` into `/public/` and set:
```js
const PROFILE_IMG = '/profile.jpg'
const RESUME_URL  = '/resume.pdf'
```

## Project Structure

```
app/
  layout.js                      # Root layout + SEO metadata
  page.js                        # The entire portfolio (single-file MVP)
  globals.css                    # Theme tokens, animations
  api/[[...path]]/route.js       # POST /api/contact (saves to MongoDB)
components/ui/                   # shadcn primitives
public/favicon.svg
```

## Color Palette

| Token       | Hex      |
|-------------|----------|
| Cream       | `#FBF4E8` |
| Soft Beige  | `#E8D3B0` |
| Rust        | `#B5532A` |
| Burnt Orange| `#C9622A` |
| Terracotta  | `#D97A4A` |
| Gold        | `#C9A24B` |
| Copper      | `#B47233` |
| Ink         | `#2A1810` |

## License

Personal portfolio © M. Karthikeyan. Code free to use as a template.
