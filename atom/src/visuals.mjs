// Inline paths share the website palette and use the same icon sprite as the console.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const group = (x, y, body, extra = '') => `<g transform="translate(${x} ${y})" ${extra}>${body}</g>`;
const use = (id, x, y, size = 24) =>
  `<use href="#${id}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" class="ink-icon"/>`;
const rect = (x, y, w, h, r = 10, cls = 'paper') =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const dot = (x, y, r = 3, cls = 'lit') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
const label = (x, y, text, cls = '') => `<text x="${x}" y="${y}" class="${cls}">${text}</text>`;
const trace = (path, delay = 0) =>
  `<path class="track" d="${path}"/><path class="signal" pathLength="100" style="--delay:${delay}s" d="${path}"/>`;
const chip = (x, y, glyph, w = 60) =>
  group(
    x,
    y,
    rect(-w / 2, -w / 2 + 5, w, w, 14, 'edge') +
      rect(-w / 2, -w / 2, w, w, 14, 'paper') +
      use(glyph, 0, 0, w * 0.5),
  );
const tick = (x, y) => group(x, y, dot(0, 0, 16, 'seal') + use('check', 0, 0, 18));
const mark = (x, y, size = 1) =>
  `<g transform="translate(${x} ${y}) scale(${size})" class="wire-logo"><ellipse rx="39" ry="15"/><ellipse rx="15" ry="39" class="upright"/><path d="M-39 0a39 15 0 0 0 78 0"/></g>`;
const words = (x, y, lengths) =>
  lengths.map((w, i) => rect(x, y + 14 * i, w, 5, 2.5, 'line-fill')).join('');
const inset = (
  id,
  text,
  art,
) => `<div class="drawing art-${id}"><svg class="blueprint" viewBox="0 0 520 360" role="img" aria-label="${text}">
  <path class="guides" d="M40 56h440M40 304h440M92 20v320M428 20v320"/>
  ${[92, 428].map((x) => [56, 304].map((y) => group(x, y, '<path class="registration" d="M-5 0H5M0-5V5"/>')).join('')).join('')}
  ${art}</svg></div>`;

const art = {
  database: () =>
    inset(
      'database',
      'A project record stored in three database layers.',
      `
 ${trace('M25 242H94L199 184') + trace('M321 184L426 242H495', -1.6)}
 ${[239, 182, 125]
   .map((y, i) =>
     group(
       260,
       y,
       `<g class="float" style="--delay:-${i * 0.6}s">
 <path class="${i === 1 ? 'glass' : 'edge'}" d="M-136 0v22q0 6 10 11l112 54q14 6 28 0l112-54q10-5 10-11V0Z"/>
 <path class="${i === 1 ? 'glass' : 'paper'}" d="M-126-10l112-54q14-6 28 0l112 54q20 10 0 20L14 64q-14 6-28 0l-112-54q-20-10 0-20Z"/>
 ${dot(-106, 28, 3) + dot(-94, 34, 3) + dot(-82, 40, 3)}
 ${i === 2 ? '<g transform="scale(1 .55)">' + use('database', 0, 0, 88) + '</g>' : ''}
 </g>`,
     ),
   )
   .join('')}`,
    ),
  auth: () =>
    inset(
      'auth',
      'A person, a device and a service authenticate with distinct credentials.',
      `
 ${[82, 180, 278].map((y, i) => trace(`M100 ${y}C194 ${y} 152 180 230 180`, -i) + chip(92, y, ['users', 'chip', 'terminal'][i], 52)).join('')}
 ${trace('M286 180H442', -1.5)}
 ${[91, 75, 60].map((r) => dot(260, 180, r, 'orbit')).join('')}
 ${dot(260, 180, 58, 'paper') + use('auth', 260, 180, 68) + chip(428, 180, 'security', 68) + tick(457, 152)}`,
    ),
  storage: () =>
    inset(
      'storage',
      'A private document sent to file storage with a time-limited link.',
      `
 ${trace('M30 225H490') + chip(76, 225, 'storage', 52) + chip(444, 225, 'external', 52)}
 <path class="edge" d="M128 123Q128 107 144 107H222L246 133H376Q392 133 392 149V268H128Z"/>
 <g class="float">${rect(177, 50, 166, 187, 12) + use('book', 217, 93, 35) + words(199, 131, [118, 88, 102, 57])}</g>
 <path class="glass" d="M119 191Q117 178 132 178H388Q403 178 401 191L389 283Q387 296 374 296H146Q133 296 131 283Z"/>
 ${use('security', 260, 236, 64) + tick(361, 274)}`,
    ),
  apis: () =>
    inset(
      'apis',
      'A GraphQL operation mapped to a custom HTTP endpoint.',
      `
 ${trace('M261 118C402 118 407 241 300 241')}
 ${rect(52, 68, 227, 104, 13) + use('apis', 87, 105, 27) + label(165, 112, 'GraphQL') + words(78, 135, [157, 112])}
 ${rect(193, 199, 267, 96, 13) + dot(221, 227, 4) + label(320, 234, 'REST endpoint') + label(323, 269, 'GET /api/custom/…', 'fine')}
 ${tick(446, 284)}`,
    ),
  agents: () =>
    inset(
      'agents',
      'An MCP client reaches tools through a scoped access token.',
      `
 ${[0, 1, 2, 3, 4, 5]
   .map((i) => {
     const x = Math.round(260 + 158 * Math.cos((i * Math.PI) / 3)),
       y = Math.round(180 + 132 * Math.sin((i * Math.PI) / 3));
     return (
       trace(`M260 180L${x} ${y}`, -0.6 * i) +
       chip(x, y, ['audit', 'layers', 'auth', 'users', 'security', 'database'][i], 52)
     );
   })
   .join('')}
 <ellipse class="orbit" cx="260" cy="180" rx="112" ry="94"/>
 ${dot(260, 180, 64, 'paper') + use('agents', 260, 170, 54) + label(260, 219, 'MCP', 'fine') + tick(311, 141)}`,
    ),
  pki: () =>
    inset(
      'pki',
      'A signed X.509 certificate links a device to its identity.',
      `
 ${trace('M22 180H498') + chip(70, 180, 'chip', 52) + chip(450, 180, 'security', 52)}
 ${rect(157, 65, 224, 246, 14, 'edge') + rect(145, 53, 224, 246, 14) + rect(156, 64, 202, 224, 8, 'outline')}
 ${mark(257, 112, 0.68) + label(257, 171, 'X.509') + words(184, 197, [143, 95, 131])}
 <g class="float">${dot(328, 258, 42, 'seal') + use('pki', 328, 258, 54)}</g>`,
    ),
};
export const illustration = (id) => art[id]();

// Parametric wire loops echo the two intersecting strings of the Atom mark.
export function orbit() {
  const paths = repeat(27, (i) => {
    const t = (i * Math.PI) / 26;
    const x = (31 * Math.cos(t)).toFixed(2),
      r = (72 + 38 * Math.sin(t)).toFixed(2);
    return `<ellipse rx="181" ry="${r}" cx="${x}" transform="rotate(${i * 1.35 - 17.55})"/>`;
  });
  return `<div class="drawing constellation"><svg viewBox="-270 -236 540 472" class="blueprint" aria-label="The two interwoven loops of the Atom mark" role="img">
 ${[150, 197, 225].map((r) => dot(0, 0, r, 'orbit')).join('')}
 <g transform="rotate(-17)"><g class="filaments">${paths}</g>
 <g transform="rotate(90)" class="filaments transverse">${paths}</g></g>
 <g class="satellite">${dot(197, 0, 5) + dot(-197, 0, 5) + dot(0, -150, 4)}</g>
 ${dot(0, 0, 49, 'paper') + mark(0, 0, 0.78)}</svg></div>`;
}

const node = (x, y, id, title, sub) =>
  group(
    x,
    y,
    rect(-84, -33, 168, 66, 12) +
      use(id, -58, 0, 25) +
      label(-34, -2, title, 'node-name') +
      label(-34, 18, sub, 'node-sub'),
  );
function compactArchitecture() {
  const tile = (x, y, glyph, text) =>
    group(
      x,
      y,
      rect(-56, -36, 112, 72, 11) + use(glyph, 0, -12, 24) + label(0, 21, text, 'compact-name'),
    );
  const lines = [62, 186, 310]
    .map(
      (x, i) =>
        trace(`M${x} 60 Q${x} 145 186 146V175`, -i * 0.8) +
        trace(`M186 211V242Q${x} 245 ${x} 323`, -i * 0.8 - 1.2),
    )
    .join('');
  return `<svg class="blueprint compact-map" viewBox="0 0 372 388" role="img" aria-label="Apps, device services and agents use Atom for identity and access to records, files and audit events.">
 ${lines + tile(62, 47, 'console', 'Web app') + tile(186, 47, 'chip', 'Device API') + tile(310, 47, 'agents', 'AI agent')}
 ${dot(186, 194, 81, 'orbit') + rect(89, 154, 194, 80, 18, 'edge') + rect(89, 149, 194, 80, 18) + mark(131, 189, 0.6) + label(222, 185, 'Atom') + label(222, 208, 'Access checks', 'fine')}
 ${tile(62, 341, 'database', 'Records') + tile(186, 341, 'storage', 'Files') + tile(310, 341, 'history', 'Events')}
 </svg>`;
}

export function architecture() {
  const paths = [66, 180, 294]
    .map(
      (y, i) =>
        trace(`M148 ${y} C262 ${y} 225 180 330 180`, -i * 0.8) +
        trace(`M412 180 C517 180 480 ${y} 594 ${y}`, -i * 0.8 - 1.2),
    )
    .join('');
  return `<div class="drawing topology"><svg class="blueprint wide-map" viewBox="0 0 742 360" role="img" aria-label="Apps, device services and agents use Atom for identity and access to records, files and audit events.">
 ${paths}
 ${node(89, 66, 'console', 'Web app', 'GraphQL') + node(89, 180, 'chip', 'Device API', 'gRPC') + node(89, 294, 'agents', 'AI agent', 'MCP')}
 ${[97, 115].map((r) => dot(371, 180, r, 'orbit')).join('')}
 ${rect(292, 101, 158, 165, 25, 'edge') + rect(292, 96, 158, 165, 25, 'paper') + mark(371, 152, 1) + label(371, 222, 'Atom') + label(371, 243, 'Access checks', 'fine')}
 ${node(653, 66, 'database', 'Records', 'Resources') + node(653, 180, 'storage', 'Files', 'Storage') + node(653, 294, 'history', 'Events', 'Audit log')}
 </svg>${compactArchitecture()}</div>`;
}
export function deploymentArt(shared) {
  const nodes = shared ? [83, 180, 277] : [180];
  return inset(
    'deployment',
    shared
      ? 'Three Atom replicas connect to one external PostgreSQL database.'
      : 'One Atom process uses a local SQLite database file.',
    nodes
      .map((y, i) => trace(`M77 180C148 180 119 ${y} 209 ${y}H261C340 ${y} 325 180 420 180`, -i * 0.8))
      .join('') +
      chip(75, 180, 'terminal', 56) +
      label(75, 239, 'Client', 'fine') +
      nodes
        .map((y) =>
          group(
            230,
            y,
            rect(-64, -30, 128, 60, 11, 'edge') +
              rect(-64, -35, 128, 60, 11) +
              mark(-30, -5, 0.43) +
              label(17, 1, 'Atom'),
          ),
        )
        .join('') +
      chip(422, 180, 'database', 72) +
      label(422, 247, shared ? 'PostgreSQL' : 'SQLite', 'fine'),
  );
}

// The path describes the relationship between the four labelled stages.
export function referenceArt(id, layers) {
  const card = (index, x, y) => {
    const [glyph, name, sub] = layers[index];
    return group(
      x,
      y,
      rect(-105, -36, 210, 82, 14, 'edge') +
        rect(-105, -42, 210, 82, 14, index === 3 ? 'glass' : 'paper') +
        use(glyph, -75, 0, 30) +
        label(-46, -4, name, 'node-name') +
        label(-46, 19, sub, 'node-sub'),
    );
  };
  let diagram;
  if (id === 'database') {
    diagram =
      repeat(3, (i) => trace(`M260 ${80 + 86 * i}v24`, -i * 0.8)) +
      layers
        .map(([glyph, name, sub], i) => {
          const w = 218 - i * 25;
          return group(
            260,
            48 + 86 * i,
            rect(-w, -25, w * 2, 58, 11, 'edge') +
              rect(-w, -31, w * 2, 58, 11, i === 3 ? 'glass' : 'paper') +
              use(glyph, 24 - w, -2, 24) +
              label(47 - w, 4, name, 'node-name') +
              label(w - 15, 4, sub, 'layer-label'),
          );
        })
        .join('');
  } else if (id === 'storage') {
    diagram =
      trace('M205 100C205 120 130 105 130 136') +
      trace('M315 100C315 120 390 105 390 136', -1.2) +
      trace('M130 221C130 250 205 232 205 256', -0.6) +
      trace('M390 221C390 250 315 232 315 256', -1.8) +
      card(0, 260, 55) +
      card(1, 130, 176) +
      card(2, 390, 176) +
      card(3, 260, 297);
  } else if (id === 'agents') {
    diagram =
      trace('M125 110C125 145 210 120 210 153') +
      trace('M395 110C395 145 310 120 310 153', -0.9) +
      trace('M260 238V264', -1.6) +
      card(0, 125, 65) +
      card(1, 395, 65) +
      card(2, 260, 193) +
      card(3, 260, 305);
  } else if (id === 'apis') {
    diagram =
      trace('M79 43V313') +
      layers
        .map(([glyph, name, sub], i) =>
          group(
            79,
            48 + i * 87,
            dot(0, 0, 26, 'paper') +
              use(glyph, 0, 0, 25) +
              trace('M26 0h48', -i * 0.6) +
              rect(72, -30, 312, 60, 10, i === 3 ? 'glass' : 'paper') +
              label(93, 6, name, 'node-name') +
              label(364, 6, sub, 'layer-label'),
          ),
        )
        .join('');
  } else if (id === 'pki') {
    diagram =
      trace('M138 62H381', -0.4) +
      trace('M382 96C382 180 272 180 260 180', -1) +
      trace('M260 180C146 180 138 218 138 285', -1.6) +
      trace('M138 292H381', -2) +
      dot(260, 180, 60, 'orbit') +
      dot(260, 180, 46, 'seal') +
      use('pki', 260, 180, 54) +
      card(0, 130, 62) +
      card(1, 390, 62) +
      card(2, 130, 292) +
      card(3, 390, 292);
  } else {
    // Follow the request clockwise from the upper left to the lower left.
    diagram =
      trace('M232 75H288') +
      trace('M391 119V244', -0.8) +
      trace('M288 285H232', -1.6) +
      dot(260, 180, 67, 'orbit') +
      dot(260, 180, 48, 'paper') +
      mark(260, 180, 0.72) +
      card(0, 129, 75) +
      card(1, 391, 75) +
      card(2, 391, 285) +
      card(3, 129, 285);
  }
  return inset(
    'reference',
    layers.map(([, title, detail]) => detail + ' · ' + title).join(', '),
    diagram,
  );
}
