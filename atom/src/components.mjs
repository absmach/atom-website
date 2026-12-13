export const git = 'https://github.com/absmach/atom';
export const docs = 'https://www.absmach.eu/docs/atom/';

export const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;

export const start = `<a class="btn primary" href="quickstart.html">${icon('terminal')}Start building</a>`;
export const actions = (path = '') =>
  `<div class="actions">${start}<a class="btn" href="${docs}${path}">${icon('book')}Read docs</a></div>`;

export function sections(heading, symbols, steps, guides) {
  const cards = steps
    .map(
      ([title, text], i) =>
        `<article><div class="step-emblem">${icon(symbols[i])}</div><h3>${title}</h3><p>${text}</p></article>`,
    )
    .join('');
  const links = guides
    .map(([title, path]) => `<a href="${docs}${path}/">${icon('book')}${title}</a>`)
    .join('');
  return `<section class="band guide-steps"><div class="wrap">
    <h2>${heading}</h2>
    <div class="steps">${cards}</div>
    <div class="reading">${links}</div>
  </div></section>`;
}

export const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function highlight(code) {
  // Format the examples at build time so selection and clipboard text stay intact.
  return escapeHtml(code).replace(
    /"[^"\n]*"|'[^'\n]*'|\$\w+|\b(?:query|mutation|curl|git|make|mkdir|test|cargo|claude)\b/g,
    (token) => {
      const kind = token[0] === '$' ? 'var' : /^['"]/.test(token) ? 'value' : 'key';
      return `<span class="token-${kind}">${token}</span>`;
    },
  );
}

export function codePanel(samples) {
  const tabs =
    samples.length === 1
      ? `<strong>${samples[0][0]}</strong>`
      : samples
          .map(([label], i) => `<button aria-pressed="${i === 0}" data-tab="${i}">${label}</button>`)
          .join('');
  return `<div class="codebox">
    <div class="tabs">${tabs}
      <button class="copy icon" aria-label="Copy example" title="Copy example">${icon('copy')}</button>
      <span class="copy-status" role="status"></span>
    </div>
    ${samples
      .map(
        ([, lang, code, description], i) => `<div class="sample" ${i ? 'hidden' : ''}>
      <div class="language">${lang}</div>
      <pre tabindex="0"><code>${highlight(code)}</code></pre>
      <p>${description}</p>
    </div>`,
      )
      .join('')}
  </div>`;
}
