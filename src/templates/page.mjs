import { escapeHtml } from './html.mjs';
import { renderFeatures } from './features.mjs';
import { renderFooter, renderMasthead, renderSources } from './layout.mjs';
import { renderStats } from './stats.mjs';

export function renderPage(release, viewportScript, themeScript) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script>
${themeScript}
    </script>
    <title>${escapeHtml(release.title)}</title>
    <meta name="description" content="${escapeHtml(release.description)}">
    <meta name="theme-color" content="#ffffff">
    <link rel="icon" href="./assets/vscode.png" type="image/png">
    <link rel="stylesheet" href="./assets/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#release-features">Skip to the updates</a>
    <div class="view-controls" hidden>
      <div class="zoom-controls" role="group" aria-label="Roundup zoom" hidden>
        <button type="button" data-zoom="out" aria-label="Zoom out">−</button>
        <output aria-live="polite" aria-label="Zoom level">100%</output>
        <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
        <button type="button" data-zoom="fit" aria-pressed="true">Fit</button>
      </div>
      <button class="theme-toggle" type="button" aria-label="Dark mode" aria-pressed="false">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/></svg>
      </button>
    </div>
    <div class="page-viewport">
    <div class="page">
${renderMasthead(release)}

      <main>
        <p class="sr-only" id="link-behavior">Feature links open the official release notes in a new tab.</p>
        <p class="feature-instruction">
          <svg class="feature-instruction__icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m5 3 14 9-7 1-3 7Z"/></svg>
          <span><strong>Explore the releases.</strong> Click any feature to open its official release notes in a new tab.<span class="feature-instruction__zoom"> Use + / − to zoom, or Fit to see everything.</span></span>
        </p>

        <div class="release-layout">
${renderStats(release.shipped)}

${renderFeatures(release.categories)}
        </div>

${renderSources(release)}
      </main>

${renderFooter()}
    </div>
    </div>
    <script>
${viewportScript}
    </script>
  </body>
</html>
`;
}
