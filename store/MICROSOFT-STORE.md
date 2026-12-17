# Microsoft Store: listing and submission guide

Everything needed to publish Shadow5S to the Microsoft Store as a free app.
The Store version is the same web app, packaged by PWABuilder, so every update
pushed to this repository reaches Store users automatically.

## Listing text (copy and paste)

**App name:** Shadow5S
(Reserve it first. If it's taken, try: Shadow5S Tool Tracer, Shadow5S by BABIN.SPACE.)

**Short description** (up to 100 characters)

> A place for every tool. One photo. True scale. Cut ready.

**Description**

> A place for every tool. One photo. True scale. Cut ready.
>
> Building a shadow board isn't hard. Getting accurate tool outlines is: tracing by hand, scanning, cleaning up lines and guessing at clearances. Shadow5S puts that part in one simple app.
>
> Lay a tool on a sheet of standard paper, take a photo, and Shadow5S does the rest. The paper is the ruler: the app finds the sheet, corrects the camera angle, traces the tool to true scale, adds clearance and finger notches, and gives you a cut-ready outline in minutes.
>
> Every tool you trace goes into a library with photos, specs and supplier links, organized in folders, so you only ever trace a tool once.
>
> FEATURES
> - True-to-scale tracing from one photo on Letter, Legal, 11x17, A4 or A3 paper
> - Webcam capture with a paper guide frame and automatic capture
> - Adjustable clearance, smoothing and finger notches
> - Export SVG, DXF and laser G-code, plus files named for popular laser, CNC and vinyl cutter software
> - Select several tools and export them as separate files or laid out on one sheet
> - Tool library with folders, photos, specs, part numbers and product links
> - Shared library, tool submissions with approval, backup and import
> - Works offline. No account, no ads, no tracking.
>
> Eliminate the waste in eliminating waste. Trace once, reuse everywhere.
>
> Also available free as a web app on Android, iPhone, iPad and Mac at babinspace.github.io/Shadow-Board
>
> Shadow5S is in beta. Always check measurements and do a test cut before cutting material.

**What's new in this version**

> First Microsoft Store release of the Shadow5S beta.

**Search terms** (up to 7)

> shadow board, 5S, tool foam, kaizen foam, tool tracing, lean, visual management

**Category:** Productivity (secondary: Utilities & tools)

**Publisher display name** (set when you create the developer account): BABIN.SPACE

**Price:** Free

**Privacy policy URL:** https://babinspace.github.io/Shadow-Board/privacy.html

**Website / support URL:** https://babinspace.github.io/Shadow-Board/ and https://github.com/BabinSpace/Shadow-Board/issues

**Copyright and trademark info:** © 2026 BABIN.SPACE. All rights reserved. Shadow5S is a trademark of BABIN.SPACE.

**Screenshots** (in this folder): `screenshot-wide-trace.png`, `screenshot-wide-library.png`, `screenshot-narrow-trace.png`, `screenshot-narrow-tool.png`

**Age rating questionnaire notes:** no violence, mature content, gambling or purchases. The app *does* let users share content: tool photos and details can be synced to a public shared library, and the owner reviews submissions. Answer the user-generated-content questions with that in mind.

## Step by step

1. **Create a free developer account.** Go to storedeveloper.microsoft.com, choose **Get started for free**, then **Individual developer**. Sign in with a personal Microsoft account, enter **BABIN.SPACE** as the publisher display name (this is what customers see), and verify with your ID and a selfie. Your legal name is used only for verification.
2. **Reserve the name.** In Partner Center, open **Apps and games → New product → MSIX or PWA app**, and reserve **Shadow5S** (or a backup name).
3. **Copy your package details.** In the new product, open **Product management → Product identity**. Copy **Package/Identity/Name**, **Package/Identity/Publisher** and **Package/Properties/PublisherDisplayName**.
4. **Build the package.** Go to pwabuilder.com, enter `https://babinspace.github.io/Shadow-Board/` and click **Start**. Then click **Package for stores → Windows**, paste the three values from step 3, set the version to `1.0.0`, and download the zip.
5. **Submit.** Back in Partner Center, start a submission:
   - **Pricing and availability:** Free, all markets.
   - **Properties:** category Productivity, privacy policy URL from above.
   - **Age ratings:** complete the questionnaire.
   - **Packages:** upload the `.msixbundle` file from the PWABuilder zip.
   - **Store listings:** paste the text above and upload the screenshots.
   - Click **Submit to the Store** and wait for certification.
6. **After it's live,** copy the Store link (it starts with `https://apps.microsoft.com/`), and paste it into `msStoreUrl` in `welcome.json` on GitHub. The app's Install screen then shows a Microsoft Store link for Windows users.

Later updates to the app don't need a new Store submission. They come from this repository automatically. Only resubmit when the app's name, icons or manifest change.
