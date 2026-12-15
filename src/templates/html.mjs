const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

export function code(text, enabled) {
  const escaped = escapeHtml(text);
  return enabled ? `<code>${escaped}</code>` : escaped;
}

export function externalLink(href, content, describedBy = 'link-behavior') {
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-describedby="${describedBy}">${content}</a>`;
}
