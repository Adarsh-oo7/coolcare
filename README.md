# Cool Care — 2-Page Local SEO Website (`coolcareacservice.com`)

Built with **Next.js 15 (App Router, Static Export)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, engineered strictly around the 2-page maximum-local-SEO architecture for **Cool Care Service & Maintenance** in Thiruvananthapuram (Trivandrum) and hosted via **GitHub Pages** on **`https://coolcareacservice.com`**.

## Pages Included (Strictly 2 Indexable URLs)

1. **`https://coolcareacservice.com/`** — Homepage (`AC Service & Repair in Trivandrum | 5,000+ Clients | Cool Care`)
2. **`https://coolcareacservice.com/ac-services-trivandrum/`** — Services, Troubleshooting, Coverage Matrix & Booking (`AC Repair, Gas Filling & Installation in Trivandrum | Cool Care`)

## GitHub Pages Deployment (`coolcareacservice.com`)

This repo is pre-configured for automatic GitHub Pages deployment:
- `next.config.ts`: `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`
- `public/CNAME`: `coolcareacservice.com`
- `public/.nojekyll`: ensures `_next/` static assets serve properly
- `.github/workflows/deploy.yml`: automatically builds `./out` and deploys to GitHub Pages on every push to `main`

### Step 1 — Push to a GitHub Repository
Create a new repository on GitHub (e.g. `coolcare-website`), then run:
```bash
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages (GitHub Actions)
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Wait ~1–2 minutes for the **Deploy Cool Care to GitHub Pages** workflow in the **Actions** tab to finish green.

### Step 3 — Connect Domain `coolcareacservice.com` (DNS Records)
At your domain registrar (GoDaddy, Namecheap, Cloudflare, Hostinger, etc.), add these DNS records for `coolcareacservice.com`:

| Type | Name / Host | Value / Points To |
|------|-------------|-------------------|
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `<YOUR_GITHUB_USERNAME>.github.io` |

*(If using Cloudflare DNS, keep the orange proxy OFF / "DNS only" while GitHub provisions your free SSL certificate.)*

### Step 4 — Verify Custom Domain & HTTPS
1. In GitHub **Settings → Pages → Custom domain**, confirm `coolcareacservice.com` is entered and passes DNS check.
2. Check **Enforce HTTPS** once the SSL certificate finishes provisioning.

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Generates static export in ./out
```
