# Shadow5S

A phone-first web app for building tool shadow boards. Photograph a tool lying on a
sheet of standard paper (11 x 17 by default). The app finds the sheet, corrects the
camera angle, traces the tool to true scale, adds clearance and finger notches, and
exports through one **Export** button that first asks how you'll use the outline: laser cutter, CNC router (with pocket depth), vinyl or craft cutter, print and cut by hand (true-scale PDF templates, tiled across pages when a tool is bigger than the paper), a handout or catalog PDF, or just the SVG and DXF files. Traced tools are kept in a library on the device.

No server, no login, no build step. It is plain HTML, CSS and JavaScript.

## Files

| File | What it is |
|---|---|
| index.html | The whole app |
| manifest.webmanifest | Lets phones install it to the home screen |
| sw.js | Offline support (works with no signal on the shop floor) |
| icon-192.png, icon-512.png | App icons |

## Put it online with GitHub Pages (free)

1. Create a GitHub account and a new **public** repository, for example `shadow-board`.
2. On the repository page choose **Add file > Upload files** and drag in all five files above. Commit.
3. Go to **Settings > Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/shadow-board/`.

The camera and offline mode need HTTPS, which GitHub Pages provides.

## Install it on a phone

- **iPhone:** open the link in Safari, tap Share, then **Add to Home Screen**.
- **Android:** open the link in Chrome, tap the menu, then **Install app** (or Add to Home screen).

## Tool records: photos, links and details

Saving a trace opens the tool's page, where you can build up its record:

- **Photos:** add as many as you like from the camera or the gallery, each tagged as Product, Trace sheet,
  In use, Label / markings, Packaging or Other. The original trace photo is kept automatically. Tap a photo to view or download it.
- **Links:** paste Amazon, McMaster-Carr, Grainger, Home Depot, Lowe's or other product links. The app reads the
  address itself (free, offline) for part numbers, brand, model and product title, and fills in anything that's empty.
- **Look up online (optional):** with your own Claude API key (from console.anthropic.com, entered under
  *Web lookup settings* at the bottom of the Library), Claude searches the web, opens your saved links, and fills in
  the description, specs, part numbers and more vendor links. The key is stored only on that device. Each lookup is
  billed to your API account, usually a few cents.
- **Details:** name, brand, model, category, board/location, description, and specs (one per line). Everything saves as you type.

## Your library

Each device keeps a working copy of the library in the browser (IndexedDB) so it works offline. With GitHub sync set up (below), the repo holds the master copy.

- **Back up library** saves one JSON file with every tool, photos included.
- **Import backup** loads that file on any device. Tools with the same ID are updated only if the backup copy is newer.
- **Export cut files (ZIP)** saves a folder per tool with an SVG, a DXF, every photo and a README (specs, links, photos), plus an index README.
  That folder structure can be committed straight into a GitHub repository.

Clearing the browser's site data deletes the library, so back up now and then.

## Shared library on GitHub

The tool library is stored in this repository under `library/`, so it is backed up and
anyone who opens the app gets it automatically.

```
library/
  library.json            every tool record (details, specs, links, outline)
  README.md               index table of all tools
  photos/<tool-id>/       every photo for each tool
  tools/<tool-name>/      SVG and DXF cut files plus a README per tool
```

- **Reading:** every visitor loads `library/library.json` when the app opens, along with any photos it
  doesn't already have. No account needed. Tap **Sync now** to check again.
- **Writing:** a device with a GitHub token saves changes into the repo automatically, about 20 seconds after
  the last edit, as one commit. Deleting a tool removes its files too.
- **Token setup:** github.com → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** →
  Generate new token. Repository access: **Only select repositories** → this repo. Permissions → **Contents: Read and write**.
  Paste it in the app under **GitHub sync** in the Library tab. It is stored only on that device.
- The repository is public, so everything synced, photos included, is public.

## Tools bigger than a standard sheet

Choose **Larger sheet + Letter reference** (or A4) in step 1. Lay the tool on any larger white sheet,
and put a Letter or A4 page with all four edges darkened (thick marker or dark tape, about 1 cm wide)
anywhere on it, not touching the tool. The app finds the dark-edged page, uses its known size for scale
and perspective, measures the larger sheet automatically, and leaves the reference out of the trace.
No measuring or typing. Webcam auto-capture is off in this mode; use Capture.

## Organizing the library

The Library opens in **Folders** view. A tool's category becomes its folder path: use `/` for subfolders,
for example `Hand tools / Pliers`. Folders show tool counts and remember which ones you left open.

- **Group by** category, board / location (e.g. `Station 3 / Drawer 2`), or brand.
- **Search** opens every folder that has a match.
- **Cards** view shows the photo cards, filtered by top-level category.
- Tools with no category go in **Unsorted**. The category box suggests common folders and the ones you've used.

## Submissions from coworkers

Anyone using the app can send their traced tools in for review:

1. **Coworker:** Library → **Submit my tools**, enter a name, pick tools, tap **Send**. The phone's share menu
   sends one file (text, email, Teams). If sharing isn't available, the file downloads instead.
2. **Library owner:** Library → **Review a submission**, pick the file. Each tool shows its outline, photos and
   details with **Approve** or **Reject**. Approved tools get a "Submitted by" line and sync to GitHub.

## Welcome video

The app opens with a demo video. People can tick **Don't show this again**, and the **Demo** button in the
header opens it any time.

To change the video, edit `welcome.json` in this repository (on GitHub: open the file, click the pencil,
paste the new YouTube link into `videoUrl`, Commit changes). Anyone who hid the old video sees the new one
once, then their "don't show again" choice applies to it.

## Legal and store

- `LICENSE`: proprietary. © 2026 BABIN.SPACE, all rights reserved. The hosted app is free to use; the code and assets may not be copied or reused without permission.
- `terms.html` and `privacy.html`: Terms of Use and Privacy Policy, linked from the app footer and welcome screen.
- `qrcode.js`: QR code generator by Kazuhiko Arase, MIT license (third-party; notice kept in the file), used by the Share screen.
- `store/MICROSOFT-STORE.md`: Microsoft Store listing text, screenshots and step-by-step submission guide.
- The app's **Install** screen (footer or welcome screen) explains installing it as a web app on Android, iPhone/iPad, Windows and Mac.

## Updating the app

Replace `index.html` in the repository, then change `VERSION` in `sw.js` (for example `sb-v2`)
so installed copies pick up the new version.

## Tips for accurate outlines

- Whole sheet in frame, tool fully on the paper, darker surface around the sheet.
- Shoot straight down from a bit higher and zoom in, to reduce lens distortion.
- Soft, even light. Hard shadows get traced as part of the tool.
- Check a known dimension with a ruler, and do a test cut before cutting a full board.

## Shadow5S Lean Store

The **Store** tab lists lean and 5S supplies picked by BABIN.SPACE plus every library tool that has an Amazon link. Shoppers set quantities and send everything to their Amazon cart in one tap (Amazon's Add to Cart form, with the BABIN.SPACE associate tag). The owner adds products by sharing them from the Amazon app to Shadow5S on Android, or with **Add a product**. Picks are saved in `library/store.json`. As an Amazon Associate, BABIN.SPACE earns from qualifying purchases.

## Versions

The app version (for example v0.8.0) shows next to the Shadow5S name at the top. See [CHANGELOG.md](CHANGELOG.md) for what changed in each version.
