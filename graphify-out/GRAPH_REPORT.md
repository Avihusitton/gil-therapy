# Graph Report - gil  (2026-05-25)

## Corpus Check
- 9 files · ~84,488 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 120 nodes · 112 edges · 12 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4f1b7c2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]

## God Nodes (most connected - your core abstractions)
1. `audit.md — בקרת איכות | גיל סיטון — מטפלת רגשית` - 15 edges
2. `architecture.md — ארכיטקטורת הפרויקט | גיל סיטון — מטפלת רגשית` - 13 edges
3. `CLAUDE.md` - 9 edges
4. `Product Marketing Context: Gil's Therapy Practice` - 6 edges
5. `אסטרטגיית Schema` - 5 edges
6. `Big-picture architecture` - 5 edges
7. `קהל היעד` - 4 edges
8. `קבצי CSS` - 4 edges
9. `אסטרטגיית SEO` - 4 edges
10. `גיל סיטון — מטפלת רגשית | M.S.W` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities (12 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (19): architecture.md — ארכיטקטורת הפרויקט | גיל סיטון — מטפלת רגשית, `assets/js/contact.js`, `assets/js/main.js`, code:block1 (שם: גיל סיטון), code:block2 (index.html          — דף הבית | מי אני, שירותים, CTA), code:block3 (/                           שורש הפרויקט), code:block8 (✅ מותר:), Long-tail keywords לשילוב: (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (16): 10. Content Quality ✅, 11. Forms and Contact ✅, 12. Final Launch Readiness ✅, 1. Design System ✅, 2. RTL ✅, 3. Mobile Responsiveness ✅, 4. SEO — On-Page ✅, 5. AI Search Readiness ✅ (+8 more)

### Community 2 - "Community 2"
Cohesion: 0.12
Nodes (15): 🛡️ Architecture & Skill Policy, Big-picture architecture, Brand & content constraints, CLAUDE.md, code:block1 (index.html  about.html  children-therapy.html  adult-therapy), code:bash (# preview the site), CRITICAL — git is locked, CSS chain (order is mandatory) (+7 more)

### Community 3 - "Community 3"
Cohesion: 0.14
Nodes (13): anchor, current, hamburger, href, isOpen, item, mobileNav, observer (+5 more)

### Community 4 - "Community 4"
Cohesion: 0.20
Nodes (6): form, payload, showError(), SUBJECT_LABELS, submitBtn, validate()

### Community 5 - "Community 5"
Cohesion: 0.18
Nodes (10): 1. Request Specification, 2. Response Specification, 3. Implementation Rules, code:json ({), code:json ({), code:json ({), Error Response, JSON Payload Schema (+2 more)

### Community 6 - "Community 6"
Cohesion: 0.22
Nodes (9): code:json ({), code:json ({), code:json ({), code:json ({), `FAQPage` (children-therapy.html, adult-therapy.html):, `MedicalBusiness` (index.html, contact.html):, `Person` (בכל הדפים):, `Service` (children-therapy.html, adult-therapy.html): (+1 more)

### Community 7 - "Community 7"
Cohesion: 0.29
Nodes (6): Output Language Rule, Primary Call to Action (CTA), Product Marketing Context: Gil's Therapy Practice, Target Audience, The Brand & Creator, Tone of Voice

### Community 8 - "Community 8"
Cohesion: 0.40
Nodes (4): גיל סיטון — מטפלת רגשית | M.S.W, טכנולוגיות, יצירת קשר, מבנה הפרויקט

### Community 9 - "Community 9"
Cohesion: 0.50
Nodes (4): `assets/css/base.css`, `assets/css/components.css`, `assets/css/tokens.css`, קבצי CSS

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (4): משני:, פרסונות:, קהל היעד, ראשי:

## Knowledge Gaps
- **76 isolated node(s):** `SUBJECT_LABELS`, `form`, `payload`, `submitBtn`, `saved` (+71 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `architecture.md — ארכיטקטורת הפרויקט | גיל סיטון — מטפלת רגשית` connect `Community 0` to `Community 9`, `Community 10`, `Community 6`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Why does `אסטרטגיית Schema` connect `Community 6` to `Community 0`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `SUBJECT_LABELS`, `form`, `payload` to the rest of the system?**
  _76 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._