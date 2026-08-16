# ResumeMatch Design Directions

## Three possible approaches

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| The Career Atelier | A warm editorial workspace where career analysis feels personal, considered, and legible rather than mechanical. Paper textures and incisive ink-blue markers suggest careful professional preparation. | 0.07 |
| Signal Studio | A bright, systems-inspired interface that makes the invisible relationship between skills and requirements visually tangible through maps, paths, and tokens. | 0.04 |
| Field Notes | A quiet, practical tool shaped like a well-used career notebook: soft sections, handwritten-like accents, and concrete next actions. | 0.08 |

## Chosen approach: The Career Atelier

### Design Movement

Contemporary **editorial design** meets a restrained **Swiss information system**. The application should feel like an expertly marked-up career dossier rather than a generic SaaS dashboard.

### Core Principles

1. **Clarity through annotation:** Scores, matches, and missing skills are presented as considered editorial notes, not noisy metrics.
2. **Warm utility:** Parchment backgrounds, paper texture, and human copy balance the precision of the analysis.
3. **Purposeful asymmetry:** Content aligns along an offset reading rail; wide gutters and varying panel spans create a report-like rhythm.
4. **One decisive accent at a time:** Navy carries authority, cobalt indicates action, teal confirms alignment, and coral calls for attention.

### Color Philosophy

The warm cream base lowers the anxiety associated with an application review. **Ink navy** provides credibility and legibility, while **cobalt blue** is the distinct active signal for action and progress. **Teal** communicates a confirmed match; **coral** is intentionally sparse and therefore meaningful when surfacing a missing requirement. The signature color is **Cobalt Ledger (#2657D9)**.

### Layout Paradigm

Use a **folio and margin-notes structure**. A slim vertical brand rail anchors the desktop composition. The main canvas is a varied editorial spread: an opening signal card, a two-column input desk, then a segmented analysis report. Sections should have unequal visual weight, avoiding a conventional centered card grid.

### Signature Elements

- Fine **cobalt evidence rules** with small circular endpoints to connect analysis sections.
- **Paper-tab chips** for skills, with angular corners and the occasional coral tab for gaps.
- An oversized **ring score** that feels like a confidently circled editorial finding.

### Interaction Philosophy

The interface treats input as a review desk. The primary comparison action feels decisive, while sample loading, clearing, and skill chips offer quiet, direct feedback. Results update in place, reinforcing that the user is iterating on their own dossier.

### Animation

Use quick 140–220 ms transitions with a custom ease-out. On analysis, the match ring draws in, result groups reveal on a 45 ms stagger, and an understated status line shifts from “ready” to “reviewed.” Hover states should lift a paper panel by 2px and darken its evidence rule. Reduced-motion users receive immediate state changes.

### Typography System

**DM Serif Display** gives headlines an editorial cadence; **DM Sans** provides compact, highly legible UI text. Headlines use tight tracking and sentence case. Data and labels use tabular numerals, uppercase micro-labels, and deliberate letter spacing. No generic sans-only presentation.

### Brand Essence

**ResumeMatch is a career-fit review desk for job seekers who want clear, practical evidence of how their résumé maps to a role.** Personality: **assured, considered, incisive**.

### Brand Voice

Headlines are direct and grounded; CTAs speak in actions, not promises. Microcopy is candid about what the tool compares.

> “Turn the job brief into your next revision.”
>
> “See the evidence. Close the gaps.”

### Wordmark & Logo

The mark consists of two overlapping document corners that create a check in negative space, with a single coral alignment point. The wordmark pairs a compact uppercase “RESUME” with the decisive cobalt “MATCH” in a custom, sharply tracked treatment.

## Style Decisions

- The ResumeMatch mark is treated as an overlapping-document/check symbol with a visible coral alignment point; the rail wordmark uses sharply tracked uppercase RESUME paired with cobalt MATCH.
- Skills appear as clipped, angular paper tabs rather than rounded application chips.
- Every primary content spread carries a fine cobalt evidence rule, endpoint, folio label, or ledger divider so the margin-note system is sustained beyond the hero.
