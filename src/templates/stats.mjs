import { escapeHtml } from './html.mjs';

export function renderStats(shipped) {
  const stats = shipped.stats.map(stat => `              <div class="stat"><dt><span aria-hidden="true">${escapeHtml(stat.emoji)}</span><span class="stat__label">${escapeHtml(stat.label)}${stat.detail ? ` <span class="stat__detail">${escapeHtml(stat.detail)}</span>` : ''}</span></dt><dd>${escapeHtml(stat.value)}</dd></div>`).join('\n');
  return `          <aside class="shipped" aria-labelledby="shipped-heading">
            <h2 id="shipped-heading"><span aria-hidden="true">🚢</span> Shipped</h2>
            <dl class="stats">
${stats}
            </dl>
            <p class="shipped__note">${escapeHtml(shipped.note)}<span class="sr-only">${escapeHtml(shipped.accessibleNote)}</span></p>
          </aside>`;
}
