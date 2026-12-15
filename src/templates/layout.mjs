import { escapeHtml, externalLink } from './html.mjs';

export function renderMasthead(release) {
  return `      <header class="masthead">
        <div class="masthead__identity">
          <img class="brand-mark" src="./assets/vscode.png" alt="" width="64" height="64">
          <div>
            <h1>${escapeHtml(release.heading[0])}<br class="desktop-break"> ${escapeHtml(release.heading[1])}</h1>
          </div>
        </div>
        <div class="masthead__meta">
          ${externalLink('https://code.visualstudio.com/updates/', 'code.visualstudio.com')}
          <p><time datetime="${escapeHtml(release.period.start.date)}">${escapeHtml(release.period.start.label)}</time> – <time datetime="${escapeHtml(release.period.end.date)}">${escapeHtml(release.period.end.label)}</time> <span aria-hidden="true">·</span> ${escapeHtml(release.versions)}</p>
        </div>
      </header>`;
}

export function renderSources(release) {
  const links = release.sources.map(source => `            <li>${externalLink(source.href, `${escapeHtml(source.label)} <span aria-hidden="true">↗</span>`)}</li>`).join('\n');
  return `        <section class="sources" aria-labelledby="sources-heading">
          <div>
            <h2 id="sources-heading">Straight from the release notes.</h2>
            <p>${escapeHtml(release.sourcesDescription)}</p>
          </div>
          <ul class="release-links" aria-label="Official release notes">
${links}
          </ul>
        </section>`;
}

export function renderFooter() {
  return `      <footer class="footer">
        <p>A community-made roundup of what’s new in VS Code. Not an official Microsoft website.</p>
        <a href="https://github.com/cyz/vscode-ships" target="_blank" rel="noopener noreferrer">View on GitHub <span class="sr-only">(opens in a new tab)</span><span aria-hidden="true">↗</span></a>
      </footer>`;
}
