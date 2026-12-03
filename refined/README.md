# Refined Works

`projects.json` contains five selections: the refined 30 Days website, isabel.fm (Day 2), the art-class essay (Day 19), the photo quilt (Day 16), and Silicon as Art (Day 25). Selection IDs follow this display order. Add only Isabel’s chosen projects and actual refinement notes.

| Field | Value |
| --- | --- |
| `id` | Stable slot identifier, such as `selection-01` |
| `title` | Chosen project title, or `null` |
| `originalDay` | Integer 1–30, or `null`; creates the original-experiment link |
| `description` | Short description, or `null` |
| `thumbnail`, `thumbnailAlt` | Optional preview URL and descriptive alt text |
| `experience` | URL/path to the refined interactive page or demonstration, or `null` |
| `embed` | `true` to embed a same-origin experience; otherwise show an open link |
| `media` | Array of `{ "type": "image" or "video", "src": "path", "alt": "description", "caption": "optional caption", "poster": "optional video poster" }` |
| `changes` | Actual refinement notes as a string or array of paragraphs, or `null` |
| `source` | Source-code URL (for example a GitHub folder), or `null` |

Local paths in this data are relative to the **portfolio root**, not to `refined/`. For example, `day-15-shelf-cat/` points to the existing cat page. Store new final-project code/media in a separate directory, such as `refined/selection-01/`, to preserve the original experiments.

`refined.js` renders both the five-card index and every project-detail page. There is no admin interface, browser-only content, database, or build step. Unfilled fields remain visible as explicit placeholders; links are created only when there is a valid destination. Video controls and image captions are supported. Embedded experiences are opt-in and restricted to the same origin; external experiences remain links.

After changing the data, run `node scripts/check-portfolio.cjs` from the repository root and preview the selected project on desktop and mobile.
