# Antonio DesRavines — Portfolio

A clean, minimalist React + TypeScript + Tailwind CSS portfolio.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx       — Fixed nav with name + horizontal section links
│   ├── About.tsx        — Hero intro + photo
│   ├── TechCarousel.tsx — Horizontal scroll tech stack with swipe hint
│   ├── Experience.tsx   — Job cards (Cisco, NC A&T)
│   ├── Projects.tsx     — Project grid (easy to add more)
│   ├── Resume.tsx       — Download PDF button
│   ├── Contact.tsx      — EmailJS contact form
│   └── Footer.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Customization Checklist

### Personal Info
- [ ] `About.tsx` — Update bio paragraph
- [ ] `About.tsx` — Add your photo: place image in `/public/photo.jpg`, uncomment the `<img>` tag
- [ ] `Experience.tsx` — Fill in bullet points for each job
- [ ] `Experience.tsx` — Add logos: place in `/public/logos/`, uncomment `<img>` tags
- [ ] `Projects.tsx` — Update GitHub links, add screenshots/GIFs to `/public/projects/`
- [ ] `Resume.tsx` — Place your resume at `/public/Antonio_DesRavines_Resume.pdf`
- [ ] `Contact.tsx` — Update email, LinkedIn, GitHub links
- [ ] `Footer.tsx` — Update GitHub, LinkedIn, email links

### Tech Stack
Edit the `TECH` array in `TechCarousel.tsx` to add/remove technologies.
Icons come from https://devicons.github.io/devicon/

### Adding a New Project
In `Projects.tsx`, copy one object in the `PROJECTS` array and fill in your details.

### EmailJS Setup
1. Create a free account at https://www.emailjs.com
2. Add a Gmail service → copy **SERVICE_ID**
3. Create a template with variables:
   `{{from_first}}`, `{{from_last}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
   → copy **TEMPLATE_ID**
4. Account → API Keys → copy **PUBLIC_KEY**
5. Paste all three into the top of `Contact.tsx`

## Build for Production

```bash
npm run build
```

Output goes to `/dist` — deploy this folder.

## Deployment

### Netlify (recommended)
1. Push to GitHub
2. Go to netlify.com → "Add new site" → "Import from Git"
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Done — auto-deploys on every push ✓

### Vercel
```bash
npx vercel
```
Follow the prompts — Vercel auto-detects Vite.
