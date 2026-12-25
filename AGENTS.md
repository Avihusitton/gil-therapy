# AGENTS RULES - GIL

## Global Rules
> This project inherits ALL global rules from:
> `C:\Avihusitton\_Global_Antigravity\GEMINI.md`
> Read it FIRST. The rules below ADD TO or OVERRIDE the global rules.

## Local Overrides
- **Git Policy (CRITICAL OVERRIDE):** LOCKED. Git אסור לחלוטין. לא init, לא commit, לא push, לא pull, לא branch, לא merge.
- **Working Mode:** `local_only`.
- **Stack:** HTML, CSS, Vanilla JavaScript (Static files only, no build tools, no frameworks).

## Project-Specific Rules

### 1. Design System & Typography
- **Primary Color:** `#D28769` (Terracotta)
- **Palette:** Terracotta + Cream + Sage Taupe
- **Fonts:** Noto Serif Hebrew (Display), Assistant (Body).
- **Tokens File:** `assets/css/tokens.css`

### 2. Multi-Agent Collaboration Policy
- **Scanning Policy:** Agents must scan ONLY the files within their defined scope. DO NOT scan the entire project.
- **Communication:** Document all changes in `audit.md`.

### 3. Agent Roles & File Scopes
- **Lead Project Manager:** Coordinates agents, enforces SEO/A11y, manages `audit.md` & `architecture.md`. Scope: `**/*`.
- **Site Architect:** HTML semantics, schema markup, sitemap.xml, robots.txt. Scope: `architecture.md`, `*.html`, `sitemap.xml`, `robots.txt`. (Cannot touch CSS).
- **Frontend Developer:** Design system, RTL layout, CSS/JS, animations, A11y, Dark mode. Scope: `assets/css/**`, `assets/js/**`, `design-test.html`. (Cannot touch HTML body text).
- **Content Strategist:** Hebrew copy, FAQ, Alt text. Scope: `*.html`, `assets/content/**`. (Cannot touch CSS/JS/Meta).
- **SEO & AI Search Specialist:** Meta tags, Schema (Person/Service/LocalBusiness/FAQ). Scope: `*.html (head)`, `sitemap.xml`, `robots.txt`. (Cannot touch body/CSS).
- **QA Engineer:** RTL checks, Mobile responsiveness, A11y (WCAG 2.1 AA). Scope: `audit.md`, `*.html (read-only)`, `assets/**`.

### 4. Brand Voice & Content Constraints (Gil)
- **Style:** Professional, empathetic, and softly grounded ("מקצועי ורך, אבל לא מדי").
- **Vibe:** Warm but highly professional clinical environment. Deep understanding of the visitor's pain point.
- **Target Audience:** Mothers of young children (0-8) and women (25-50) seeking trauma/emotional therapy.
- **CTA Rule (CRITICAL):** Do NOT mention, suggest, or design any "online calendar booking" features. WhatsApp button or Contact Form only.
- **Language:** All copy MUST be precise, sensitive Hebrew.
