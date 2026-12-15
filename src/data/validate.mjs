const categoryIds = new Set(['big-loud', 'big-quiet', 'small-loud', 'small-quiet']);
const statuses = new Set(['Experimental', 'Preview', 'Insiders']);

function requireText(value, name) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${name} must be non-empty text.`);
}

function requireDate(value, name) {
  requireText(value, name);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value))) {
    throw new Error(`${name} must be a valid ISO date.`);
  }
}

function requireNotesUrl(value, name) {
  requireText(value, name);
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.hostname !== 'code.visualstudio.com' || !/^\/updates\/v1_\d+$/.test(url.pathname)) {
    throw new Error(`${name} must link to an official VS Code release page.`);
  }
}

export function validateRelease(release) {
  requireText(release.title, 'release.title');
  requireText(release.description, 'release.description');
  requireText(release.versions, 'release.versions');
  requireText(release.sourcesDescription, 'release.sourcesDescription');
  if (!Array.isArray(release.heading) || release.heading.length !== 2) throw new Error('release.heading must have two lines.');
  release.heading.forEach((line, index) => requireText(line, `release.heading[${index}]`));
  for (const part of ['start', 'end']) {
    requireDate(release.period[part].date, `release.period.${part}.date`);
    requireText(release.period[part].label, `release.period.${part}.label`);
  }
  if (release.period.start.date > release.period.end.date) throw new Error('The release period is reversed.');
  requireText(release.shipped.note, 'release.shipped.note');
  requireText(release.shipped.accessibleNote, 'release.shipped.accessibleNote');

  const stats = release.shipped.stats;
  if (!Array.isArray(stats) || stats.length === 0) throw new Error('release.shipped.stats must not be empty.');
  for (const stat of stats) {
    for (const field of ['emoji', 'label', 'value']) requireText(stat[field], `stat.${field}`);
    if (stat.detail !== undefined) requireText(stat.detail, `stat.detail (${stat.label})`);
  }

  if (!Array.isArray(release.sources) || release.sources.length === 0) throw new Error('release.sources must not be empty.');
  const sourceUrls = new Set();
  for (const source of release.sources) {
    requireText(source.label, 'source.label');
    requireNotesUrl(source.href, `source.href (${source.label})`);
    if (sourceUrls.has(source.href)) throw new Error(`Duplicate source: ${source.href}`);
    sourceUrls.add(source.href);
  }

  if (!Array.isArray(release.categories) || release.categories.length !== categoryIds.size) {
    throw new Error('Release categories must include each of the four chart quadrants.');
  }
  const seenCategories = new Set();
  const seenLinks = new Set();
  for (const category of release.categories) {
    if (!categoryIds.has(category.id) || seenCategories.has(category.id)) throw new Error(`Invalid or duplicate category: ${category.id}`);
    seenCategories.add(category.id);
    requireText(category.label, `category.label (${category.id})`);
    if (!Array.isArray(category.features) || category.features.length === 0) throw new Error(`Category ${category.id} must contain features.`);
    for (const feature of category.features) {
      requireText(feature.title, `feature.title (${category.id})`);
      requireText(feature.emoji, `feature.emoji (${feature.title})`);
      requireNotesUrl(feature.href, `feature.href (${feature.title})`);
      if (!new URL(feature.href).hash) throw new Error(`Feature ${feature.title} must link to a specific section.`);
      if (seenLinks.has(feature.href)) throw new Error(`Duplicate feature link: ${feature.href}`);
      seenLinks.add(feature.href);
      if (feature.status !== undefined && !statuses.has(feature.status)) throw new Error(`Unknown status for ${feature.title}: ${feature.status}`);
      requireText(feature.detail, `feature.detail (${feature.title})`);
      if (feature.titleSuffix !== undefined) requireText(feature.titleSuffix, `feature.titleSuffix (${feature.title})`);
      if (feature.titleCode !== undefined && typeof feature.titleCode !== 'boolean') throw new Error(`Invalid titleCode for ${feature.title}.`);
      if (feature.detailCode !== undefined && typeof feature.detailCode !== 'boolean') throw new Error(`Invalid detailCode for ${feature.title}.`);
      if (!Array.isArray(feature.position) || feature.position.length !== 2 || feature.position.some(value => typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100)) {
        throw new Error(`Feature ${feature.title} must have chart coordinates from 0 to 100.`);
      }
    }
  }
}
