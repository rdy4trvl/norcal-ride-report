# Launch checklist

Everything below is done once. Times are estimates.

## 1. Fill in the contact email (1 minute)
In `_config.yml`, replace `YOUR-EMAIL@example.com` with the address readers should use.

## 2. Turn on the signup form (5 minutes)
Follow `apps-script/README.md`, then paste the web app URL into `signup_endpoint` in `_config.yml`.

## 3. Register the domain (10 minutes, about $12 a year)
Buy **norcalridereport.com** at any registrar (Cloudflare, Porkbun, Namecheap, Squarespace Domains).

## 4. Point the domain at GitHub Pages (10 minutes, then up to 24 hours to take effect)
At the registrar's DNS settings add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | rdy4trvl.github.io |

Then in the repo: **Settings → Pages → Custom domain**, type `norcalridereport.com`, **Save**. When the check turns green, tick **Enforce HTTPS**.

Do this only after step 3. If the custom domain is set before you own it, the site points at a domain that doesn't exist yet.

## 5. Turn on GitHub Pages (2 minutes)
**Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.**
GitHub Pages on a free account needs the repo to be **public**. (Issue files are visible in the repo before their date, but the site itself won't show an issue until its date.)

## 6. Point the weekly tasks at this repo
In the weekly prompts, `{{REPO}}` = `rdy4trvl/norcal-ride-report`.
