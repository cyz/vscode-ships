# VS Code Ships

VS Code Ships is a community-made visual roundup of Visual Studio Code updates.
It organizes release highlights into four quadrants, Big and loud, Big and quiet,
Small and loud, and Small and quiet, alongside a snapshot of shipped activity.
Each feature links to the official release notes so you can explore the details.

The site is static and has no runtime dependencies.

On desktop windows (1024 CSS pixels and wider), the roundup fits the window
automatically. Use the zoom buttons to inspect details and **Fit** to return to
the overview. Zoomed content can be scrolled, and browser zoom remains available.
Smaller windows keep the scrolling layout. Without JavaScript, the page remains
available at its natural size.

The highlighted **Explore the releases** tip explains how to open feature details
and use desktop zoom. A subtle moon icon at the top right toggles **Dark mode** on desktop and mobile,
with a dark palette inspired by VS Code. The initial theme follows your system
unless you have saved a choice; selections persist when browser storage is
available. A `?clawpilotTheme=light` or `?clawpilotTheme=dark` URL parameter
overrides the initial theme.

## Run locally

Clone the repository, open it in VS Code, and open [index.html](./index.html) in
the integrated browser. No installation, server, build step, or dependencies are
required.

These files can also be published to any static host, including GitHub Pages.

## Development

Node.js 18 or newer is needed to regenerate the site. No package
installation is required.

```sh
npm run build  # regenerate index.html (including inline UI scripts) and assets/styles.css
npm run check  # validate release data and check that generated files are current
```

Commit the generated files alongside their sources so direct browser access and
static hosts continue to work without a build step. Do not edit generated files
directly.

## Updating the roundup

1. Add a release data module in [src/data/](./src/data/), following the existing
   module's structure and linking features to official release notes.
2. Update [src/data/index.mjs](./src/data/index.mjs) to export the release to publish.
3. Run `npm run build`, then `npm run check`.
4. Commit the new data, the updated release selection, and the generated files.

## Sources and attribution

Official source links and the verification date are recorded in each release
data module. The [VS Code release notes](https://code.visualstudio.com/updates)
are the source of truth for feature details and availability.

The VS Code logo is provided by
[code.visualstudio.com](https://code.visualstudio.com/assets/apple-touch-icon.png).
Visual Studio Code and its logo are Microsoft trademarks. This is a
community-made project, not an official Microsoft website.
