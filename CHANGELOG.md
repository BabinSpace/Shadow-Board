# Shadow5S versions

Shadow5S is in beta, so versions start with 0. A new feature raises the middle
number (0.8 → 0.9). A small fix raises the last number (0.8.0 → 0.8.1).
The version shows next to the Shadow5S name at the top of the app. The detailed notes are at https://shadow5s.babin.space/versions.html.

## 0.18.0 (Dec 31, 2026)
- Import a scanned PDF (beta): every page of a multi-page scan is traced automatically, every shape becomes a tool, sizes come from the scanned page size, and clearance and smoothing are picked per tool (drawn outlines get no added clearance, solid tools 1.5 mm). Optional AI label reading, a review list before saving, and a "PDF import · beta" tag on each tool that syncs to the shared library.
- Squaring up: "Square to long axis" now aligns each shape to its tightest-fitting rectangle, so rectangular shapes no longer come out tilted and oversized.
- Fixed: the Close button on a tool's details didn't work since 0.13.

## 0.17.0 (Dec 31, 2026)
- Search: a page for every library tool (outline, size, details, SVG and DXF downloads), a library index at /library/, a sitemap, robots.txt, better titles and descriptions, share previews and structured data. Tool pages and the sitemap update whenever the owner's library syncs.
- Tool directory: Handout or catalog has a new layout, a printable directory of thumbnails (12 tools per Letter page) with each tool's outline, details and a QR code to its page. Catalog pages (one tool per page) get the QR code too.

## 0.16.0 (Dec 31, 2026)
- Edit outline on saved tools: a Smoother slider (off to strongest) and a Clearance slider (3 mm tighter to 6 mm looser), with a live before/after preview, Apply, and Undo. Holes are kept.

## 0.15.0 (Dec 31, 2026)
- Mirror tools in the Export sheet: a flip button (⇋) on each row of the quantity list flips that tool left to right in the file, and "Flip all" flips every tool. Mirrored tools are named "(mirrored)" in files and in the File Cabinet.

## 0.14.1 (Dec 30, 2026)
- Export quantities can go down to 0 to leave a tool out (it's crossed out and skipped), and you can type a number straight into the box. The total shows how many tools are left out.

## 0.14.0 (Dec 30, 2026)
- File Cabinet (new Files tab): every file made with Export is kept on the device with a summary (tools and quantities, document size, pieces or pages, settings, who made it and when). Download, share or delete it when you choose.
- Exports no longer download automatically; an "Also download each file right away" box brings that back.

## 0.13.0 (Dec 30, 2026)
- Close gaps in drawn outlines: when a pen outline on the paper has a gap, the app bridges just the gap and fills the shape, instead of tracing the thin pen line. Setting: "Gaps in drawn outlines" (close automatically / leave open). Works in several-tools mode too.
- Saved tools that look like an open line get a "Close the outline" button in their details, with Undo.

## 0.12.0 (Dec 30, 2026)
- Several tools on one sheet: pick "Several tools: trace them all" and every separate tool on the paper becomes its own outline (shapes inside a tool stay as its holes). Tap a tool to leave it out, name each one, then save or export them all at once.
- Read labels with AI: Claude reads the names written on the paper next to each tool and fills in name, brand, model and category (uses your Claude API key; runs automatically after each photo unless turned off).
- Look up online fixes: photos are converted to real JPEG before sending (non-JPEG photos made lookups fail), clearer error messages (bad key, no credit, model, offline), and a Test key button.

## 0.11.0 (Dec 30, 2026)
- Tighter nesting: tries several part orders and keeps the shortest result (30 tools on a 12 in roll: 1.78 m, about 28% less than rows).
- Spacing between nested shapes defaults to 3 mm.
- Roll or sheet length: grow as needed, or a fixed length with extra pieces (one file per piece, in a ZIP) for what doesn't fit.
- Vinyl exports default to the nested layout.

## 0.10.0 (Dec 30, 2026)
- Version notes page (versions.html) with the full development history, linked from the footer and the version number.

## 0.9.0 (Dec 30, 2026)
- Getting-started guide (shadow5s.babin.space/guide.html): install, trace, export, your library vs the shared library, backups, sharing tools. Linked from Share, Install and the footer; the share message includes it.

## 0.8.0 (Dec 30, 2026)
- Units: millimeters, centimeters or inches across the app and the export sheet.
- Export quantities: set how many of each tool (for example 3 screwdrivers and 2 hammers). Copies nest on one sheet and repeat on PDF templates.
- Roll presets are exact inch sizes.
- Version number shown in the header.

## 0.7.0 (Dec 30, 2026)
- Nesting: put all selected shapes on one sheet, turned and fitted by their real outlines to use the least material.
- Vinyl cutters: roll width presets (9 to 48 in) and spacing between shapes.

## 0.6.1 (Dec 30, 2026)
- GitHub token: the message under Save token shows the sync result instead of staying on "Syncing now".

## 0.6.0 (Dec 23, 2026)
- Holes: openings inside a tool (a wrench ring, the inside of a clevis) are kept as foam islands, in every export. A setting fills them in instead.

## 0.5.0 (Dec 17, 2026)
- Share to the community library, with an owner inbox and email alerts.
- Shadow5S Lean Store, "On Amazon" badges and one-tap Amazon cart (Amazon Associate).
- Export button right under the trace preview.
- Contact: shadow5s@babin.space.

## 0.4.0 (Dec 17, 2026)
- One Export button that asks how you'll use the outline (laser, CNC router with pocket depth, vinyl, print-and-cut PDF, catalog, files).
- PDF export: true-scale templates with tiling or larger pages, and catalog pages.
- 39 outlines imported from the Shape Index.

## 0.3.0 (Dec 16, 2026)
- Renamed to Shadow5S, a BABIN.SPACE product, at shadow5s.babin.space.
- Narrated tutorial video, product page, terms and privacy pages.
- Trace on any larger sheet with a dark-edged reference sheet; custom paper sizes.

## 0.2.0 (Dec 16, 2026)
- Select several tools and export them together.
- Webcam capture with a paper guide frame and auto-capture.
- Library folder tree, photos, product links, tool submissions.

## 0.1.0 (Dec 16, 2026)
- First version: photo to true-scale outline, tool library, GitHub sync.
