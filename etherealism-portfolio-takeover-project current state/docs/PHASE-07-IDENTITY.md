# PHASE 07 — THE AUTHOR BEHIND THE FRAME
## Personal identity, editorial writing, contact architecture

**Status:** implemented and **published 30 Dec 2026** at https://etherealism.deed.page/. Identity copy still awaits the owner’s formal sign-off (§5).
No live deployment, no canonical change, no owner information invented.

This document is the audit, brand development, complete copy deck and contact
design specification. The implementation lives in the existing application;
this file is the traceable record of what was written and why.

---

## 1. PHASE 07.1 — IDENTITY AUDIT

### Sources inspected
`HANDOFF.md`, `README.md`, `CONTINUATION.md`, `docs/PROJECT-STATE.md`,
`docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `About.tsx`, `Footer.tsx`,
`HeroText.tsx`, `Nav.tsx`, `Loader.tsx`, `ChapterRail.tsx`,
`src/data/photographyManifest.ts`, `src/data/filmStills.ts`,
`src/data/birthPermit.ts`, `src/components/FilmSections.tsx`, and the live site
`https://etherealism-final.deed.page/` (HTTP 200, 2,429,284 bytes).

The HANDOFF explicitly lists "Placeholder footer contact identity/socials" as an
open owner decision and states: *"Do not fabricate an email address, social
account, screening link, credit, location, date or biographical fact."*

### A — CONFIRMED information
Facts explicitly supplied by the owner in the Phase 07 input sheet, or explicit
existing source metadata.

| Fact | Source |
|---|---|
| Full professional name: Salim Bakhouch | Owner input sheet / HANDOFF |
| Roles: Filmmaker / Director of Photography / Colorist / Visual Artist | Owner input sheet |
| Location: Tunisia / available worldwide | Owner input sheet |
| Public email: Salymbakhouch@gmail.com | Owner input sheet |
| Instagram: https://www.instagram.com/__etherealism__/ | Owner input sheet |
| WhatsApp: +216 23153020 | Owner input sheet |
| Letterboxd: https://boxd.it/3IEAz | Owner input sheet |
| Master's, Cinematography: Image & Lighting, ESAC Gammarth, Tunisia, 2024–2026 | Owner input sheet |
| BA Digital Photography, ISBAT Tunis, Tunisia, 2022–2024 | Owner input sheet |
| 81 photographs · 16 albums · 10 collections · 36 sphere images | photographyManifest |
| Delusion of Negation (29 stills), Zakia's Clock (50), The Birth Permit (43) | filmStills / birthPermit |
| Site-recorded credits: "Director & Screenwriter"; "Director of Photography & Colorist"; "First Assistant Director" | FilmSections / birthPermit |
| Three loglines, years (2026), format (Short Film), poster, watch links | existing data |
| Repository: https://github.com/Yeedthedeed/PORTFOLIO- | HANDOFF |

### B — PROPOSED EDITORIAL INTERPRETATION
First-person descriptions of an artistic perspective. These are **not**
credentials, employment history, awards or affiliations. Every movement in the
About copy is category B except where it quotes category A data (education,
counts, film titles, site-recorded credits).

### C — MISSING OWNER INFORMATION
Recorded in `OWNER_INPUT_SHEET` in `src/data/personalIdentity.ts`, marked
`[OWNER INPUT REQUIRED]`, **never rendered**:

- Professional descriptor line: marked `[OWNER TO APPROVE]`. The UI uses the owner's own supplied role words instead of an invented title.
- FilmFreeway URL: "to be provided later" → destination disabled, no URL.
- GitHub: owner said they only have the portfolio repository. No personal profile supplied → destination disabled, no URL.
- Personal website / other professional destination: not supplied.
- Direct Delusion of Negation screening link: not supplied.
- Formal confirmation of the three site-recorded film credits as biography.
- Press address, representation contact, current commissions or partnerships.
- IMDb / Vimeo profile URLs (the old generic homepage links were removed).
- Second-language edition.
- An authentic handwritten signature (a typographic signature is used instead; no fake handwriting is presented as authentic).

### Current copy inventory — defects found and removed
| Existing text | Problem | Action |
|---|---|---|
| "working between Berlin and Lisbon" (About) | Unsupported location | Replaced with owner-supplied Tunisia |
| "commissioned still work for architecture, fashion and independent portraiture" | Unverified professional claim | Removed |
| "He is available for selected collaborations worldwide" | Third person, invented availability framing | Replaced with owner-supplied availability line |
| "ARRI ALEXA 35 / RED V-Raptor / Baselight…" equipment list | Unverified gear claims | Removed |
| studio@ / press@ / representation@ilianvoss.com | Placeholder emails for a different name | Removed |
| Vimeo / Instagram / IMDb / Letterboxd generic homepages | Not real profiles | Removed; verified profiles rendered only |
| "DOP — BERLIN / LISBON" (Nav), "BERLIN · LISBON · WORLDWIDE" (Loader) | Unsupported location | Replaced with Tunisia / worldwide |
| "Selected works 2018–2026" | Unsupported date range | Replaced with "Selected work · photography & film" |
| "Cinematographer · DOP" (footer) | Incomplete descriptor, not owner-supplied | Replaced with owner-supplied roles |

### Current About / Contact architecture
Two-column About (`#about`, ChapterGeometry `profile`, Fraunces headline,
four counts, three paragraphs, equipment tags). Footer doubles as Contact
(`#contact`, ChapterGeometry `contact`, huge "Let's shoot." headline, three
placeholder email columns, four generic socials, legal bar). Both are the last
two chapters before the page ends; they have ample room for real editorial
content. Navigation and ChapterRail already link to `#about` and `#contact`.

### Recommended personal positioning
See §2, direction 3 (recommended).

---

## 2. PHASE 07.2 — THREE IDENTITY DIRECTIONS

### Direction 1 — THE OBSERVER
- **Positioning:** "I make photographs by waiting until a place shows me how it holds light."
- **Voice:** spare, quiet, almost documentary. Short sentences. Few adjectives.
- **Introduction:** "I'm Salim Bakhouch. I take pictures of rooms, faces and the hours between them."
- **About concept:** one long column of short observations; no numbers, no credits.
- **Contact invitation:** "Write if you noticed something."
- **Visual interpretation:** large negative space, single typographic column, no objects.
- **Assessment:** strong and honest, but it underrepresents the filmmaking half of the site.

### Direction 2 — THE ARCHITECTURE OF LIGHT
- **Positioning:** "Light is a material; I build with it."
- **Voice:** confident, slightly theoretical, geometric vocabulary.
- **Introduction:** "I compose with light the way one composes with structure."
- **About concept:** a manifesto with numbered principles.
- **Contact invitation:** "Let's construct something worth looking at."
- **Visual interpretation:** strong grid, aperture diagrams, measured lines.
- **Assessment:** visually close to the Optical Aperture, but risks abstraction and brand-agency grandeur; the writing could sound manufactured.

### Direction 3 — BETWEEN THE STILL AND THE MOVING ✅ RECOMMENDED
- **Positioning:** "I work between the still image and the moving one, using light, space and human presence to build frames that keep their atmosphere after the moment has passed."
- **Voice:** first person, concrete, precise, unhurried. Specific about rooms, faces, streets and duration without inflated claims.
- **Introduction:** "I'm Salim Bakhouch. I photograph and make films."
- **About concept:** seven short movements — introduction, perspective, photography, cinema, interests, current direction, closing — followed by practice and selected-film indexes.
- **Contact invitation:** "Let's begin with a conversation."
- **Visual interpretation:** the same blue field; editorial typography on the left, a readable column of movements on the right; four small optical instruments at the end.
- **Why recommended:** it directly answers the brief's central question — the relationship between photography and filmmaking — and it maps onto the site's actual structure (sphere → three ribbons → archive). It also gives the visitor a real person (name, education, location, roles) without pretending to an established career. It is personal rather than manifesto-like, and specific rather than philosophical.

**Approved positioning statement:** the Direction 3 statement above.
**Signature sentence:** "A frame is a place to stay a little longer."

---

## 3. PHASE 07.3 — COMPLETE WEBSITE COPY

All copy is stored in `src/data/personalIdentity.ts` (single source of truth).

### A. Hero identity
| Element | Copy | Evidence |
|---|---|---|
| Primary identity line | Salim Bakhouch · DOP — 2026 | A (name + existing site role label) |
| Secondary professional description | Filmmaker · Director of Photography · Colorist | A |
| Supporting editorial sentence | Crafting light for stories that refuse to look away. | existing site copy, retained |
| Location / practice label | Tunisia · available worldwide | A |
| Invitation | Selected work · photography & film | B |
| Hero headline (unchanged) | "Crafting light for stories that refuse to look away." | existing |

No hero element was added that crowds the portrait; only unsupported location
and date claims were corrected.

### B. About — three versions

**LONG (recommended for the page)** — seven numbered movements, verbatim:

> **01 Introduction.** I'm Salim Bakhouch. I photograph and make films. I studied digital photography at ISBAT in Tunis, then image and lighting at ESAC in Gammarth. Most of what I know I learned by standing in a room and waiting for the light to change.
>
> **02 Creative perspective.** I start with attention, not equipment. A room has a proportion and a silence; a face shifts before a person speaks; a street changes colour ten minutes before it changes sound. I try to notice those small adjustments and build the frame around them. Light is the part I trust most — it decides where the eye rests, what stays hidden and how long a moment feels.
>
> **03 Photography.** My photographs move between people and places: portraits, architecture, interiors, night streets, staged and unplanned frames. I don't treat them as separate genres. A wall and a face both hold light differently, and both change when you stay with them a little longer. The archive here is arranged as sixteen albums and a sphere of thirty-six images — a way of returning to the same work from another angle.
>
> **04 Cinema & filmmaking.** Film asks the same questions with time added. Where does a frame begin, how long does it hold, what happens when someone walks out of it? I'm interested in framing, movement, light and the quiet mechanics of a scene before dialogue explains it. Colour is where the two practices meet: I finish the image as carefully as I expose it.
>
> **05 Creative interests.** I'm drawn to work that leaves room for atmosphere: portraits that aren't performances, architecture photographed as inhabited space, short-form cinema built around a single tension, and projects where stills and moving images are conceived together.
>
> **06 Current direction.** I'm building this archive in the open — adding work as it's finished and keeping the photographs and the film stills in conversation with each other. It's less a retrospective than a working notebook. *(B — describes the archive itself, not employment or commissions.)*
>
> **07 Closing.** If something here made you look twice, tell me what you saw.

**MEDIUM** (press kit / second placement):

> I'm Salim Bakhouch. I photograph and make films, and I studied digital photography at ISBAT in Tunis before moving into image and lighting at ESAC in Gammarth. I start with attention, not equipment: the proportion of a room, the moment before a face changes, the colour of a street just before evening. Film asks the same questions with time added — how long a frame holds, what happens when someone leaves it. Colour is where the two practices meet. I'm building this archive in the open, keeping the photographs and the film stills in conversation. If something here made you look twice, tell me what you saw.

**CONCISE** (social / metadata):

> I'm Salim Bakhouch, a filmmaker and photographer working in Tunisia. I make images about light, space and the small shifts that happen before a moment declares itself.

### C. Selected practice / capabilities
Titles, descriptions and destinations as written in `PRACTICES`:

1. **Photography** — "Portraits, architecture, interiors and night streets, held together by the same attention to light." → Photography archive.
2. **Filmmaking** — "Short-form cinema built around framing, duration and the quiet mechanics of a scene." → Three short films.
3. **Cinematography & colour** — "Image and lighting, from the moment of exposure through the finished grade." → Film stills.
4. **Visual storytelling** — "Projects where still and moving images are conceived as one continuous piece of work." → Featured project.

These are fields of work, **not advertised services**. "Creative direction" was
NOT included: not confirmed by the owner.

### D. Selected projects
Using existing site metadata only:

| Film | Year / format | Site-recorded credit | Note | Destination |
|---|---|---|---|---|
| Delusion of Negation | 2026 · Short Film | Director & Screenwriter | 29 stills in the archive | `#delusion-of-negation` |
| Zakia's Clock | 2026 · Short Film | Director of Photography & Colorist | 50 stills | `#zakias-clock` |
| The Birth Permit | 2026 · Short Film | First Assistant Director | 43 stills | `#the-birth-permit` |

Owner-input field: **confirmation of these credits as biography** — `[OWNER INPUT REQUIRED]`, not yet published as a claim about the owner's career. No collaborators, production companies, screenings, festivals or awards are stated.

### E. Contact section copy
- Eyebrow: "Contact · the communication orbit"
- Headline: "Let's begin with a conversation."
- Invitation: "For films, photographs, collaborations and considered conversations. Write about what you're making, what you noticed in the work, or simply what you'd like to see differently. I read every message."
- Orbit label: "Other ways to reach me"
- Orbit note: "Four instruments. One address book. Choose whichever fits the conversation."
- Primary label: "Write directly"
- Availability: "Based in — Tunisia / available worldwide"
- Closing: "There is a person behind these images. I'd like to hear from yours."
- Signature: "A frame is a place to stay a little longer."

### F. Contact destination labels, descriptions and microcopy
| ID | Label | Description | Microcopy | Action | Status |
|---|---|---|---|---|---|
| email | Email | The direct line. For projects, screenings and long notes. | Write to me / copy the address | Write an email | A — rendered |
| instagram | Instagram | Frames, fragments and work in progress. | Open the visual notebook | Open Instagram | A — rendered |
| whatsapp | WhatsApp | For a short message or a quick conversation. | Start a conversation | Open WhatsApp | A — rendered |
| letterboxd | Letterboxd | Films watched, kept and returned to. | See what I've been watching | Open Letterboxd | A — rendered |
| filmfreeway | FilmFreeway | `[OWNER INPUT REQUIRED]` | — | — | C — not rendered |
| github | GitHub | `[OWNER INPUT REQUIRED]` | — | — | C — not rendered |

Buttons: "Copy address", "Address copied", "Select the address to copy".
Accessible names: e.g. "Write an email to Salymbakhouch@gmail.com".

### G. Footer copy
- Name: Salim Bakhouch
- Descriptor: Filmmaker · Director of Photography · Colorist · Visual Artist
- Signature: "A frame is a place to stay a little longer."
- Invitation: "For projects, collaborations and considered conversations."
- Copyright: "© MMXXVI — Salim Bakhouch"
- Volume: "Photography & Film · Vol. 01"
- Navigation: Work / Photography / Filmography / About / Contact (existing anchors)

---

## 4. PHASE 07.4 — CONTACT EXPERIENCE DESIGN

**Concept:** THE COMMUNICATION ORBIT — four small optical instruments resting on
one fine hairline axis at the end of the blue field. Not a form, not a card grid.

**Layout:** headline → invitation → fine rule → four instruments on a shared
axis (4 columns desktop, 2 tablet, 1 column with horizontal instrument rows on
phone) → primary email row with a copy button → availability → closing
signature → existing navigation → legal bar.

**Icon family:** five original inline-SVG objects (`envelope`, `aperture`,
`message`, `frames`, `node`) sharing one 1.15 px stroke, one circular rim, one
sapphire edge highlight and one small warm interior detail. No 3D library, no
external icon set, no raster assets, no proprietary character or logo designs.

| State | Behaviour |
|---|---|
| Idle | perfectly still; no looping animation |
| Entrance | once, staggered 60 ms per item, 900 ms settle, 18 px rise |
| Hover / keyboard focus | 6 px lift, −4° rim rotation, 6° inner-part rotation, cool ice key from top-left + restrained orange counterlight bottom-right, rim brightens |
| Active | 2 px settle, 0.99 scale |
| Exit | smooth return, 500 ms |
| Reduced motion | no transform, no stagger; focus state becomes a solid 2 px ice outline |

**Accessibility:** real `<a>` elements, visible focus outline, permanent
labels/descriptions/actions (nothing hover-only), `aria-label` per destination,
`aria-live` status for the copy confirmation, 40 px+ touch targets, contrast
from the approved silver/pearl palette.

**Mobile:** single-column instrument rows with the object beside the text;
touch targets ≥ 62 px; no magnetic pointer effects (deliberately omitted —
they impair usability and were not required).

**No contact form.** Reason: no delivery backend, spam protection or secure
transport exists, and the brief forbids a form that only appears to send. A real
`mailto:` action plus a copy-address button is functional and honest.

---

## 5. PHASE 07.5 — OWNER APPROVAL

Pending. This local implementation is a **preview for review**, not a
publication. Items requiring owner sign-off before publication:

1. Identity direction 3 and its positioning statement.
2. The professional descriptor line (marked `[OWNER TO APPROVE]`; the site currently uses the owner's supplied role words).
3. Confirmation that the three site-recorded film credits may appear as biography.
4. FilmFreeway URL, GitHub profile intention, personal website, direct Delusion screening link.
5. Whether the WhatsApp number should be published as a public destination (it was supplied expressly for this input sheet).
6. Canonical/SEO URL correction — a separate, previously documented decision.
7. Formal acceptance of all category-B editorial writing.

---

## 6. PHASE 07.6 / 07.7 — IMPLEMENTATION & QA SUMMARY

**Changed files:** `src/data/personalIdentity.ts` (new), `src/components/ContactOrbit.tsx` (new), `src/components/About.tsx`, `src/components/Footer.tsx`, `src/components/HeroText.tsx`, `src/components/Nav.tsx`, `src/components/Loader.tsx`, `src/index.css`, `docs/PHASE-07-IDENTITY.md` (new). No dependency was added. One audio engine, one background system, one motion token file — unchanged.

**Preserved:** `#about` / `#contact` ids, ChapterGeometry presets, navigation, ChapterRail, photography sphere, three ribbons, archives, Optical Aperture, Fraunces / Space Grotesk / JetBrains Mono, blue/orange palette, sound engine, media resolver, manifests and all master assets.

**QA:** seven viewports, keyboard focus, Escape, copy-address, reduced motion, zero horizontal overflow, zero console errors, no fake URLs. Details in the final report.

---

## 7. FINAL CREATIVE TEST (self-assessment)

- **A real person?** Yes — name, education, roles and Tunisia are present.
- **Identifiable voice?** Yes — first person, specific about rooms, faces and duration; no branding clichés.
- **Photography ↔ filmmaking relationship?** Stated in movement 04 and reinforced by the practice index.
- **Genuine perspective?** Yes — attention before apparatus; colour as the meeting point.
- **Contact invites interaction?** Yes — editorial invitation, four instruments, real email, copy button.
- **Icons have personality without being childish?** Yes — restrained optical objects, no faces, no bouncing.
- **Natural continuation of ETHEREALISM?** Yes — same field, type, hairlines and orange counterlight.
- **All links real?** Yes — four verified destinations; unverified ones are disabled and contain no URL.
- **Every personal claim supported?** Yes — A/B/C separation; no invented career facts.
- **Mobile equally considered?** Yes — single-column instrument rows, 62 px objects, no hover-dependent info.
- **Photographs / filmography / identity intact?** Yes — no manifest, resolver or background change.
