# VS Code Ships

VS Code Ships is a community-made visual roundup of Visual Studio Code updates.
It organizes release highlights into four quadrants, Big and loud, Big and quiet,
Small and loud, and Small and quiet, alongside a snapshot of shipped activity.
Each feature links to the official release notes so you can explore the details.

The site is static and has no runtime dependencies. Its content is driven by
release data, so it can be updated for new roundups without changing the page
templates.

## Run locally

Open [index.html](./index.html) directly in a browser. No installation, server,
build step, framework, or dependencies are required to view or host the site.

The site needs only these three files, kept together:

- [index.html](./index.html)
- [assets/styles.css](./assets/styles.css)
- [assets/vscode.png](./assets/vscode.png)

Upload them unchanged to any static host, including GitHub Pages.
All asset paths are relative, so subdirectory hosting also works.
Every feature is a native link to the official release notes in a separate tab.
The page works without JavaScript; a small inline script only enables the
optional dark theme.

## Development

Node.js 18 or newer is needed only to edit and regenerate the site. No package
installation is required.

```sh
npm run build  # regenerate index.html and assets/styles.css
npm run check  # validate release data and check that generated files are current
```

Commit the generated files alongside their sources so direct browser access and
static hosts continue to work without a build step. Do not edit generated files
directly.

## Project structure

- [src/data/](./src/data/) contains release data modules, such as
  [december-2026.mjs](./src/data/december-2026.mjs), with metadata, official
  sources, features, chart positions, and shipped metrics.
  Feature order is also the reading order on tablets and mobile. Positions are
  percentages within each desktop quadrant; `[x, y]` is measured from the top left.
  [src/data/index.mjs](./src/data/index.mjs) selects which release the build uses.
- [src/data/validate.mjs](./src/data/validate.mjs) checks required content, known
  categories and statuses, official deep links, duplicates, and chart coordinates.
- [src/templates/](./src/templates/) renders the page and its layout, feature,
  and statistics components as static HTML.
- [src/styles/](./src/styles/) separates theme tokens, base components, and
  responsive layouts.
- [scripts/build.mjs](./scripts/build.mjs) generates the two distributable files
  and can check that they match the sources.
- [assets/](./assets/) contains the runtime stylesheet and logo; the
  [docs/](./docs/) folder holds the reference graphic and is not needed to run
  the site.

## Updating the roundup

1. Add a release data module in [src/data/](./src/data/), following the existing
   module's structure and linking features to official release notes.
2. Update [src/data/index.mjs](./src/data/index.mjs) to export the release to publish.
3. Run `npm run build`, then `npm run check`.
4. Commit the new data, the updated release selection, and the generated files.

## Content and layout

- Keep the date range explicit: shipped metrics are not live counters.
- The white canvas, typography, and emojis follow
  [the social graphic](./docs/social-image-december.png), preserved as a reference
  rather than a runtime asset. On desktop (80rem and wider), features follow
  the graphic's four quadrants and axes, with Shipped in a separate sidebar.
  Tablets and mobile keep the existing stacked layout: Shipped leads directly
  below the header, followed by Big and loud, Big and quiet, Small and loud,
  and Small and quiet. Features use two columns on tablets and one on mobile.
- Experimental, Preview, and Insiders labels follow the official notes.
  Labels are always visible.
  Every feature includes a short description below its title.
- Link to the most specific official section available. Text fragments can
  highlight an entry in supporting browsers while keeping a usable section
  anchor elsewhere.
- Preserve the meaning and date range of metrics from the official sources.
- The default theme stays light to match the social graphic regardless of the
  operating system. `?clawpilotTheme=dark` opts into dark mode;
  `?clawpilotTheme=light` explicitly selects the default.

## Sources and attribution

Official source links and the verification date are recorded in each release
data module. The [VS Code release notes](https://code.visualstudio.com/updates)
are the source of truth for feature details and availability.

The VS Code logo is provided by
[code.visualstudio.com](https://code.visualstudio.com/assets/apple-touch-icon.png).
Visual Studio Code and its logo are Microsoft trademarks. This is a
community-made project, not an official Microsoft website.
