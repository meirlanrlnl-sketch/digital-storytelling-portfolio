# Digital Storytelling — My Creative Journey

An English-language academic portfolio for Zhambylkhan Meirlan, Faculty of Philology, L.N. Gumilyov Eurasian National University, 2026–2027. The 15 weekly entries are editable example topics. A professor can follow a chapter, search the archive, or open a shared URL such as `week.html?week=07`.

## Preview locally

From this directory, run the following command and visit [the local portfolio](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

VS Code Live Server also works. HTTP preview exercises the same file checks as GitHub Pages. Opening `index.html` directly works for navigation, but browsers restrict checks for missing documents under `file://`. No build, package installation, or API key is needed.

## Replace a weekly example

1. Put documents in `assets/documents/week-01/` through `week-15/`. Place recordings in `assets/audio/`, videos in `assets/videos/`, and gallery pictures or covers in `assets/images/`.
2. Open [js/data.js](js/data.js). In `portfolioData.weeks`, find the corresponding `learningWeek(...)` entry. Keep its week number to preserve shared links. The next three arguments are its title, category, and overview.
3. Add a fifth argument containing the fields you want to change. The commented example at the end of the data file includes every media type. Replace the example's paths and titles with your actual files. Paths are relative to the website root, including when the data file lives inside `js/`. Filename case must match exactly.
4. Set `example: false` once the topic is confirmed and enter its actual `status`. Status is an author-entered academic record. Uploading a file alone does not certify submission or completion.
5. Reload the dashboard and the individual page. Empty weekly sections are omitted. Each card reports the available resource types. Check the download, preview, and adjacent week links.

For example, replace the Week 1 entry with the following **after filling in your own details**.

```js
learningWeek(1, 'Your confirmed topic', 'Written Assignments', 'Your overview.', {
  example: false,
  status: 'Draft',
  date: 'Your assignment date',
  objectives: ['The actual learning objective'],
  assignment: 'The instructions you received.',
  work: 'Your written assignment or a description of your work.',
  files: [
    { type: 'pdf', title: 'My assignment', src: 'assets/documents/week-01/assignment.pdf' }
  ]
}),
```

| Field | Content |
| --- | --- |
| `cover` | Relative image path. Each default week has its own illustrated SVG. |
| `date`, `status`, `assignment`, `work`, `reflection` | Plain text. Paragraph breaks are preserved in long passages. |
| `objectives`, `tools`, `skills` | Arrays of text strings. |
| `files` | Array of objects with `type`, `title`, `src`, and optional `preview` pointing to a converted PDF. |
| `videos` | Objects with `title`, `type: 'mp4'` or `'youtube'`, and `src` containing the file path or public YouTube URL. |
| `audio` | Objects with `title` and `src` pointing to an MP3 file. |
| `images` | Objects with `title`, descriptive `alt`, and `src`. Storyboards and screenshots use this format. |
| `externalLinks` | Objects with `title` and a complete `https://` website URL in `url`. |

Use a category from `portfolioData.categories` for a consistent archive. A new category on a week automatically creates a filter. Week links, chapter groupings, and the week total are derived from the data. The timeline shows a dashed marker for Draft or In progress and a gold marker for Submitted, Complete, Completed, or Assessed. Each marker identifies the author-entered status in its accessible label and tooltip.

## Documents and media

PDFs open in an expandable preview and have a standalone link for browsers that use a separate PDF reader. Word and PowerPoint documents download. Add a PDF version in `preview` for an inline preview. Use local files for reliable downloads. Images open in a keyboard-accessible gallery. Use Left and Right to navigate, and Escape to close.

The site checks local media paths over HTTP before displaying download and preview controls. Missing documents and media receive a fallback message. External sites and YouTube control their own availability and embedding settings. A YouTube entry also includes a link to the video on YouTube.

## About, final project, and reflection

- Under `portfolioData.profile`, set `photo` and `photoAlt` to replace the monogram photo placeholder. Edit `skills` to change the skill cards.
- Under `portfolioData.finalProject`, fill in the project title, description, intended learners, CEFR level, learning objectives, target language, script, platform, responsibilities, and reflection. The `storyboard` array uses the image gallery format. The `videos`, `files`, and `externalLinks` arrays use the weekly resource formats. The screening, documentation, and storyboard controls activate when their content is available.
- Under `portfolioData.journal`, write each reflection in its `text` field. Until then the corresponding prompt reads “Reflection pending.”
- The student introduction and institutional wording are in `about.html`. Shared navigation appears in each of the six static HTML pages.

## Publish on GitHub Pages

1. Create a repository for the portfolio. With GitHub Free, use a public repository for branch-based Pages hosting.
2. Commit **the contents of this project folder** at the root of the repository's `main` branch. The root should contain `index.html`, the five other HTML files, `css/`, `js/`, and `assets/`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose **main** and **/(root)**, then save. After the Pages deployment completes, open the URL shown in the Pages settings.
5. Open `portfolio.html` and `week.html?week=15` on the published site. Future commits to the publishing branch update the site.

For a repository with an existing source tree, you can instead place the contents of this portfolio inside `docs/` and select **/docs** in step 4. [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Visual style

The current design follows the supplied cobalt-blue, silver, and black poster reference, with condensed uppercase headings, handwritten name typography, textured panels, and chrome sculpture. The landing page links directly to each portfolio section. Barlow Condensed and Explora are bundled locally with their licenses.

## Artwork and libraries

The monochrome photographs and chrome visuals are illustrative artwork generated with the built-in image generation tool. The chrome knot replaces a portrait on the landing page. The final-project panel uses the projector still.

| Local image | Image brief |
| --- | --- |
| [Chrome background](assets/images/chrome-background.jpg) | A flowing mirror-chrome ribbon around the edges of a dark textured stone surface. |
| [Chrome sculpture](assets/images/chrome-story.png) | An intertwined liquid-chrome ribbon knot on a transparent background. |
| [Opening still](assets/images/opening-still.jpg) | A lone traveler on a rocky alpine ridge looking into misty mountain ranges, photographed in a grainy silver-gelatin style. |
| [On set](assets/images/on-set.jpg) | A vintage 16 mm camera beside a notebook and pencil, with raking window light and analogue grain. |
| [Projection](assets/images/projection.jpg) | A classic two-reel projector casting a beam through dust in a dark theater. |

The weekly SVG illustrations are local, editable artwork. The site bundles Playfair Display, Space Grotesk, and Inter with their licenses in `assets/fonts/`. Lucide 0.468.0, GSAP 3.12.5, and ScrollTrigger are bundled in `js/vendor/`; the original license notices are retained. Essential controls and navigation work without the animation libraries. [GSAP license](https://gsap.com/standard-license/)

## Verification

The cobalt poster redesign was checked across all six pages at 320, 390, 768, 1024, and 1440 pixels in Chrome. Navigation, search, filters, timeline mode, the mobile menu, image loading, and browser console checks passed.

Checked in installed Google Chrome with Playwright on 3 December 2026.

- All 15 weekly cards and shared URLs, previous/next navigation, chapter links, search, filters, grid/timeline controls, mobile menu keyboard access, and back-to-top behavior passed.
- Responsive checks covered viewport widths of 320, 390, 768, 1024, and 1440 pixels. A width issue in the final-project preview was corrected.
- A temporary copy with sample resources verified PDF previews, Word/PowerPoint downloads with matching file bytes, MP4 playback, MP3 metadata, the image gallery, missing-resource placeholders, and final-project controls.
- Reduced-motion behavior and navigation with GSAP/ScrollTrigger unavailable passed.
- Shipped pages passed JavaScript syntax, local-resource paths, image loading, and browser console checks.

YouTube embedding was checked with an intercepted test response. Playback of an actual published YouTube video, physical iPhone/Android devices, and Safari/Firefox remain unverified. GitHub Pages deployment awaits a destination repository.
