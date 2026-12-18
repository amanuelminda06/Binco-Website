# Binco Website

Full-stack website for **Binco** (beverage distributor in Ethiopia): public marketing site + admin panel.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS + Prisma (SQLite)**.

## What’s included

- Public site: Home, About (Overview / What We Do / Distributors / Binco Cares), Brands, Careers (list + detail + application), News (list + article), Contact.
- Admin panel (`/admin`): edit page sections/cards/text/images, manage brands/news/vacancies/hero slides/stats/locations/footer, review applicants (CV download + status), manage job-alert subscribers, contact inbox, admin users & password reset.
- Database + seed with the Stitch design content (site looks complete on first run).
- File uploads (local by default; S3-compatible optional).
- Emails via SMTP (application confirmation, admin contact notification, applicant-selected, job alerts).

## Stack (free / low-cost)

- **Next.js 14** (App Router) – single app for public + admin.
- **Prisma + SQLite** – zero-config local DB (`file:./dev.db`). Can be switched to Postgres (Neon/Supabase free tier) by changing `provider` in `prisma/schema.prisma`.
- **Auth** – custom admin auth (signed session cookie, bcrypt passwords). No paid auth service.
- **Uploads** – local disk (`public/uploads`) by default. Optional S3-compatible storage (Cloudflare R2 / AWS S3 / Supabase S3).
- **Email** – Nodemailer over any SMTP (Gmail app password, Resend SMTP, Mailtrap, etc.).

## Setup

### 1) Install
```bash
npm install
```

### 2) Configure environment
```bash
cp .env.example .env
```
Edit `.env` (see “Environment variables” below). The defaults work for local dev (SQLite + local uploads). Email sending needs SMTP credentials.

### 3) Create database and seed
```bash
npm run setup
```
This runs `prisma generate`, `prisma db push`, and seeds the database.

(You can also run them separately: `npm run db:generate`, `npm run db:push`, `npm run db:seed`.)

### 4) Run
```bash
npm run dev
```
Open http://localhost:3000

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | yes | Database connection. Default SQLite: `file:./dev.db`. For Postgres use a Postgres connection string and set `provider = "postgresql"` in `prisma/schema.prisma`. |
| `AUTH_SECRET` | yes | Long random secret (32+ chars) used to sign admin sessions. |
| `NEXT_PUBLIC_APP_URL` | yes | Public base URL, used in email links (e.g. `http://localhost:3000` or your production domain). |
| `SMTP_HOST` | for email | SMTP host (e.g. `smtp.gmail.com`, `smtp.resend.com`). |
| `SMTP_PORT` | for email | SMTP port (usually `587`). |
| `SMTP_USER` | for email | SMTP username. |
| `SMTP_PASS` | for email | SMTP password / app password / API key. |
| `SMTP_FROM` | for email | From address, e.g. `Binco <no-reply@yourdomain.com>`. |
| `ADMIN_NOTIFY_EMAIL` | for email | Address that receives contact-form notifications. |
| `STORAGE_DRIVER` | no | `local` (default) or `s3`. |
| `S3_ENDPOINT` | s3 only | S3-compatible endpoint (e.g. Cloudflare R2 endpoint). |
| `S3_REGION` | s3 only | Region (`auto` for R2). |
| `S3_BUCKET` | s3 only | Bucket name. |
| `S3_ACCESS_KEY_ID` | s3 only | Access key. |
| `S3_SECRET_ACCESS_KEY` | s3 only | Secret key. |
| `S3_PUBLIC_URL` | s3 only | Public base URL for uploaded files. |

> If SMTP is not configured, the app will log email payloads to the server console in development (so you can still test flows).

## First admin / login

The seed creates the first admin user:

- **URL:** http://localhost:3000/admin/login
- **Email:** `admin@binco.com`
- **Password:** `Admin123!`

**Change this password immediately** (Admin > Users) or create your own admin and delete the default.

### Create another admin
1. Log in as the seeded admin.
2. Go to **Admin > Users > Add user** and create a new admin.
3. (Optional) delete the default seeded admin.

### Password reset
Use “Forgot password” on the admin login page. A reset link is emailed to the admin address (requires SMTP). In dev without SMTP, the reset link is printed to the server console.

## Useful scripts

```bash
npm run dev        # start dev server
npm run build      # production build
npm run start      # run production build
npm run db:seed    # re-seed (upserts settings/admin/templates; refreshes content)
npm run db:studio  # open Prisma Studio to inspect/edit DB
```

## Project notes

- `code.html` is the original Stitch export kept for reference.
- `binco-logo-pattern.svg` is the brand logo.
- Uploaded files are stored in `public/uploads/` when using local storage.
