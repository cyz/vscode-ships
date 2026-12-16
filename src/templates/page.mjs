import { escapeHtml } from './html.mjs';
import { renderFeatures } from './features.mjs';
import { renderFooter, renderMasthead, renderSources } from './layout.mjs';
import { renderStats } from './stats.mjs';

export function renderPage(release) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script>
      (() => {
        const param = new URLSearchParams(window.location.search).get("clawpilotTheme");
        const theme = param === "dark" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", theme);
      })();
    </script>
    <title>${escapeHtml(release.title)}</title>
    <meta name="description" content="${escapeHtml(release.description)}">
    <meta name="theme-color" content="#ffffff">
    <link rel="icon" href="./assets/vscode.png" type="image/png">
    <link rel="stylesheet" href="./assets/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#release-features">Skip to the updates</a>
    <div class="page">
${renderMasthead(release)}

      <main>
        <p class="sr-only" id="link-behavior">Feature links open the official release notes in a new tab.</p>
        <p class="feature-instruction">Click a feature to see more details.</p>

        <div class="release-layout">
${renderStats(release.shipped)}

${renderFeatures(release.categories)}
        </div>

${renderSources(release)}
      </main>

${renderFooter()}
    </div>
  </body>
</html>
`;
}
