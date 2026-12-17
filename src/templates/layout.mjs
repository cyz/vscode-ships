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
          <div class="masthead__links">
            ${externalLink('https://code.visualstudio.com/updates/', 'code.visualstudio.com')}
            <button class="theme-toggle" type="button" aria-label="Dark mode" aria-pressed="false" hidden>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/></svg>
            </button>
          </div>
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
