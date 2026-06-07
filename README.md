# Job Search Command Center — MS New-Grad Toolkit

A clean, fast, **zero-build** front end for running a focused job search and
recruiter-outreach campaign as a new-graduate MS student. Deploys to Vercel in
about a minute.

It includes:

- **Top 50 roles** MS grads actually get hired into — with required skills,
  rough early-career US comp ranges, and one-click LinkedIn / job-board searches.
- **Major employers** with their **official careers pages and university /
  new-grad program links** — verified, public sources.
- **Job boards & resources** — where new-grad roles are really posted.
- **An outreach playbook** — how to find and reach a recruiter the right way.
- **Outreach templates** — copy-and-personalize LinkedIn notes and emails.
- **A personal outreach tracker** — your own contact database, saved in your
  browser (`localStorage`), with CSV import/export.

---

## A note on "5,000 recruiter emails"

This project deliberately does **not** ship a list of scraped or guessed
recruiter email addresses, and it isn't built to harvest them. That's not
squeamishness — it's what actually works:

- Mass-emailing thousands of scraped contacts is **spam**. It tanks your
  sending-domain reputation right when you need it, and can run afoul of
  **CAN-SPAM / GDPR / CASL**.
- Guessed addresses (`first.last@company.com`) are **wrong most of the time**,
  so they bounce — which further flags you as a spammer.
- Recruiters and ATS systems filter generic blasts on sight.

A short list of **well-researched, personalized** contacts beats a 5,000-person
blast every time. The **Outreach Playbook** tab shows you how to find the right
person (LinkedIn, alumni networks, Handshake, official channels, and compliant
tools like Hunter/Apollo for genuine 1:1 outreach), and the **Tracker** is where
you build *your own* clean, consented contact list.

---

## Run locally

It's plain HTML/CSS/JS — no install needed. Because the data loads via a normal
`<script>` tag (not `fetch`), you can even just open the file directly:

```bash
# Option A: double-click index.html, or
open index.html

# Option B: serve it (any static server works)
python3 -m http.server 5173
# then visit http://localhost:5173
```

## Deploy to Vercel

**Via the dashboard (easiest):**
1. Push this repo to GitHub (already done if you're reading this there).
2. Go to vercel.com → **Add New… → Project** → import this repository.
3. Framework preset: **Other**. Build command: *(leave empty)*. Output dir: *(leave empty / root)*.
4. **Deploy.** That's it.

**Via the CLI:**
```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

There's no build step, so deploys are instant.

---

## Editing the data

All content lives in **`data.js`** as `window.APP_DATA`. Edit in place:

| Key             | What it is                                                        |
|-----------------|-------------------------------------------------------------------|
| `meta`          | Title, "updated" date, and the footer disclaimer.                 |
| `roles`         | The 50 roles: `title`, `category`, `skills[]`, `salary`.          |
| `companies`     | Employers: `name`, `sector`, `careers`, `students` (program URL). |
| `resources`     | Job boards: `name`, `url`, `note`.                                |
| `outreachGuide` | Playbook steps: `step`, `detail`.                                 |
| `templates`     | Message templates: `name`, `channel`, `body`.                     |

Add a role by appending an object to `roles`; add an employer by appending to
`companies`. No rebuild required — refresh the page.

> Salary numbers are rough US early-career estimates and vary a lot by location,
> company, and year. Career links are official company domains; confirm they
> still resolve before applying.

## File layout

```
index.html    App shell + navigation
styles.css    Theme, layout, responsive design (light/dark)
app.js        Rendering + the localStorage-backed tracker (CSV import/export)
data.js       All content (window.APP_DATA) — edit this to update the site
vercel.json   Static hosting config + basic security headers
```

## Tech

Vanilla HTML/CSS/JS. No framework, no dependencies, no build. The tracker
persists to `localStorage` (per-browser) and never sends your data anywhere.
