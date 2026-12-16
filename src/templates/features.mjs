import { code, escapeHtml } from './html.mjs';

function renderFeature(feature) {
  const title = `${code(feature.title, feature.titleCode)}${feature.titleSuffix ? escapeHtml(feature.titleSuffix) : ''}`;
  const detail = `<span class="feature__detail">${code(feature.detail, feature.detailCode)}</span>`;
  const statusClass = feature.status === 'Insiders' ? ' feature__status--insiders' : '';
  const status = feature.status ? `<span class="feature__status${statusClass}">${escapeHtml(feature.status)}</span>` : '';
  const [x, y] = feature.position;
  return `                  <li style="--x: ${x}%; --y: ${y}%">
                    <a class="feature" href="${escapeHtml(feature.href)}" target="_blank" rel="noopener noreferrer" aria-describedby="link-behavior">
                      <span class="feature__emoji" aria-hidden="true">${escapeHtml(feature.emoji)}</span>
                      <span class="feature__copy"><span class="feature__title">${title}</span>${detail}${status}</span>
                    </a>
                  </li>`;
}

function renderCategory(category) {
  return `              <section class="release-column release-column--${escapeHtml(category.id)}" aria-labelledby="${escapeHtml(category.id)}">
                <h3 id="${escapeHtml(category.id)}">${escapeHtml(category.label)}</h3>
                <ul class="features">
${category.features.map(renderFeature).join('\n')}
                </ul>
              </section>`;
}

function renderAxes() {
  const labels = [
    ['noticed', '↑ Everyone notices'], ['hood', '↓ Under the hood'],
    ['tiny', '← Tiny'], ['huge', 'Huge →'], ['tweak', 'tweak'],
    ['nice', 'nice'], ['big', 'big'], ['massive', 'massive'],
  ];
  return `              <div class="chart-axes" aria-hidden="true">
                <div class="chart-axis chart-axis--vertical"><span></span></div>
                <div class="chart-axis chart-axis--horizontal"><span></span></div>
${labels.map(([id, label]) => `                <span class="chart-label chart-label--${id}">${escapeHtml(label)}</span>`).join('\n')}
              </div>`;
}

export function renderFeatures(categories) {
  return `          <section class="release-region" aria-labelledby="updates-heading" aria-describedby="updates-description">
            <h2 class="sr-only" id="updates-heading">December updates</h2>
            <p class="sr-only" id="updates-description">Features are grouped by size of change and how noticeable they are. These editorial categories are not a measured ranking.</p>
            <div class="feature-columns" id="release-features" tabindex="-1">
${renderAxes()}
${categories.map(renderCategory).join('\n\n')}
            </div>
          </section>`;
}
