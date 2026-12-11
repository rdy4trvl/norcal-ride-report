# NorCal Ride Report

The website for **NorCal Ride Report**, an independent weekly briefing on cycling in Northern California. Published every Thursday at 6 a.m. Pacific at norcalridereport.com.

Built with Jekyll and hosted on GitHub Pages. No build tools to install: GitHub builds the site every time something is pushed to `main`.

## Where things live

| What | File |
|---|---|
| Each issue | `_issues/YYYY-MM-DD-issue-N.md` |
| Events calendar | `_data/events.yml` |
| Deadlines list | `_data/deadlines.yml` |
| Regions | `_data/regions.yml` |
| Site settings (email, signup link) | `_config.yml` |
| Home, Events, Archive, About, Subscribe pages | `index.html`, `events/`, `archive/`, `about/`, `subscribe/` |
| Look and feel | `assets/css/site.css` |
| Signup form helper, quick-bites, event filters | `assets/js/site.js` |
| Signup collector for Google Sheets | `apps-script/` |
| Weekly review sheets (not published) | `drafts/` |

## How an issue goes live

1. Tuesday evening: the draft is opened as a pull request on a `draft/YYYY-MM-DD` branch.
2. Wednesday: Doug reviews and merges it. An issue dated in the future stays hidden until the site rebuilds on or after its date.
3. Thursday 5 a.m.: links are rechecked, fixes are committed, and a push to `main` rebuilds the site. The issue appears at `/issues/YYYY-MM-DD/`.

## Issue front matter

```
---
title: "Short headline"
date: 2026-12-24
issue: 2            # internal only, never shown on the site
headline: "Short headline"
weekend: "Fri Dec 25 – Sun Dec 27"
description: "One sentence for search results, under 155 characters."
---
```

Quick bites are written as `- **[Tag] Short name.** Text. [Source](URL)` so phones can show just the tag and name until tapped.
