import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { actions, codePanel, docs, escapeHtml, git, icon, sections, start } from './components.mjs';
import { hardware } from './hardware.mjs';
import { products } from './products.mjs';
import { examples, stories } from './stories.mjs';
import { architecture, deploymentArt, illustration } from './visuals.mjs';
import { reference, walkthrough } from './walkthroughs.mjs';

const output = new URL('../dist/', import.meta.url);
const origin = 'https://atom.absmach.eu';
const cardImage = `${origin}/assets/og-image.png`;
const cardAlt = 'Atom — Your backend. Secure by design. Open source. Rust, PostgreSQL and SQLite.';
// Drop obsolete pages and assets before copying the current site.
rmSync(output, { recursive: true, force: true });
cpSync(new URL('./static/', import.meta.url), output, { recursive: true });

writeFileSync(new URL('assets/hardware.svg', output), hardware(false));
writeFileSync(new URL('assets/hardware-light.svg', output), hardware(true));

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const sprite = read('icons.svg');
const entries = Object.entries(products);
const logo = `<a class="brand" href="index.html" aria-label="Atom home"><img src="assets/atom.svg" alt="" width="38" height="38">atom</a>`;
const links = entries
  .map(
    ([id, item]) =>
      `<a href="${id}.html">${icon(id)}<span>${item.name}<small>${item.short}</small></span></a>`,
  )
  .join('');
const rail = `<div class="rail"><nav class="wrap" aria-label="Products">${entries.map(([id, p]) => `<a href="${id}.html">${icon(id)}${p.name}</a>`).join('')}</nav></div>`;
const header = `<header><div class="wrap bar">
    ${logo}
    <button class="menu icon" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav">${icon('menu')}</button>
    <nav id="main-nav" aria-label="Main">
      <details class="products">
        <summary>Product ${icon('chevron')}</summary>
        <div class="dropdown">
        <a class="platform-link" href="platform.html">${icon('overview')}Platform overview ${icon('right')}</a>
        ${links}
        <a href="use-cases.html">${icon('layers')}Use cases</a>
        <a href="deployment.html">${icon('workspace')}Deployment</a>
        </div>
      </details>
      <a href="developers.html">Developers</a>
      <a href="security.html">Security</a>
      <a href="${docs}">Docs</a>
      <a href="about.html">About</a>
    </nav>
    <a class="github" href="${git}" aria-label="Atom on GitHub">${icon('github')}<span>GitHub</span></a>
    <button class="theme icon" aria-label="Switch to light mode">${icon('sun')}</button>
    <a class="btn primary" href="quickstart.html">Get started</a>
  </div></header>`;
const footer = `<footer><div class="wrap foot">
  <div>${logo}<p>Open source by <a href="https://www.absmach.eu/">Abstract Machines</a></p></div>
  <div><h3>Product</h3><a href="platform.html">Platform</a>${entries.map(([id, p]) => `<a href="${id}.html">${p.name}</a>`).join('')}</div>
  <div><h3>Developers</h3><a href="quickstart.html">Quickstart</a><a href="developers.html">Developer hub</a><a href="use-cases.html">Use cases</a><a href="deployment.html">Deployment</a><a href="security.html">Security</a><a href="index.html#preview">Console preview</a><a href="${docs}">Documentation</a></div>
  <div><h3>Open source</h3><a href="about.html">About Atom</a><a href="${git}">GitHub</a><a href="${git}/issues">Issues</a><a href="${git}/blob/main/LICENSE">Apache 2.0</a></div>
</div></footer>`;

function page(slug, pageTitle, pageDescription, body, script = '') {
  // Cloudflare serves each HTML page at its extensionless URL.
  const url = `${origin}/${slug === 'index' ? '' : slug}`;
  const title = escapeHtml(pageTitle).replaceAll('"', '&quot;');
  const description = escapeHtml(pageDescription).replaceAll('"', '&quot;');
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Atom">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${cardImage}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${cardAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${cardImage}">
  <meta name="twitter:image:alt" content="${cardAlt}">
  <meta name="theme-color" content="#090b0a">
  <link rel="icon" href="assets/favicon.svg?v=2" type="image/svg+xml" sizes="any">
  <script src="theme.js"></script>
  <link rel="preload" href="assets/geist.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="stories.css">
  ${Object.hasOwn(products, slug) ? '<link rel="stylesheet" href="walkthroughs.css">' : ''}
  ${script === 'dashboard' ? '<link rel="stylesheet" href="dashboard.css">' : ''}
  <script defer src="app.js"></script>
  ${script ? `<script defer src="${script}.js"></script>` : ''}
</head>
<body>
  ${sprite}
  <a class="skip" href="#main">Skip to content</a>
  ${header}
  <main id="main">
    ${body}
  </main>
  ${footer}
</body>
</html>`;
  writeFileSync(
    new URL(`${slug}.html`, output),
    html.replaceAll(`href="${slug}.html"`, `aria-current="page" href="${slug}.html"`),
  );
}

const consoleViews = [
  ['dashboard', 'overview', 'Dashboard', 'Overview'],
  ['entities', 'auth', 'Entities', 'Identity &amp; access'],
  ['groups', 'users', 'Groups'],
  ['resources', 'layers', 'Resources'],
  ['roles', 'security', 'Roles'],
  ['policies', 'branch', 'Policies'],
  ['audit', 'history', 'Audit log'],
];
const viewButtons = consoleViews
  .map(([name, glyph, label, section]) => {
    const heading = section ? `<small>${section}</small>` : '';
    return `${heading}
          <button data-view="${name}" aria-pressed="${name === 'dashboard'}">${icon(glyph)}${label}</button>`;
  })
  .join('');
const preview = `<section id="preview" class="wrap section">
  <div class="kicker">Admin console</div>
  <div class="preview-head"><h2>See what’s running.</h2><p>Explore two sample tenants. Select a chart to inspect records, or trace an access decision in the audit log.</p></div>
  <div class="console-frame">
    <div class="dashboard">
      <div class="dashbar">
        <strong><img src="assets/console-mark.svg" alt="" width="26" height="26">Atom</strong>
        <label>${icon('workspace')}<select aria-label="Sample tenant"><option>Northwind</option><option>Acorn Labs</option></select>${icon('chevron')}</label>
        <small>Sample data</small>
        <button class="enlarge" aria-label="Expand console" title="Expand console">${icon('expand')}</button>
      </div>
      <div class="dashcontent">
        <div class="views" role="group" aria-label="Console navigation">
          ${viewButtons}
          <small>Developer</small>
          <a href="security.html">${icon('terminal')}Playground${icon('external')}</a>
          <div class="operator"><span>AD</span><div>admin<small>Human</small></div></div>
        </div>
        <label class="mobile-view">View<select aria-label="Console view">${consoleViews.map(([name, , label]) => `<option value="${name}">${label}</option>`).join('')}</select>${icon('chevron')}</label>
        <div class="screen"><noscript>Enable JavaScript to explore the console.</noscript></div>
      </div>
    </div>
  </div>
  <dialog class="console-dialog" aria-label="Expanded Atom console"></dialog>
  <a class="textlink" href="${docs}user-guide/dashboard/">${icon('book')}Console guide</a>
</section>`;

const quick = [
  [
    'Docker Compose',
    'Shell',
    `git clone https://github.com/absmach/atom.git
cd atom
test -f .env || cp .env.example .env
make up`,
    'Requires Git, Docker with Compose, and GNU Make. This starts PostgreSQL, Atom, and the admin UI at localhost:3005.',
  ],
  [
    'SQLite',
    'Shell',
    `git clone https://github.com/absmach/atom.git
cd atom
test -f .env || cp .env.example .env
mkdir -p data
DATABASE_URL="sqlite://data/atom.db" cargo run --locked`,
    'Requires Git, the Rust toolchain, clang, and mold. This starts the backend alone. Use one process and a database file on local disk.',
  ],
];

const story = stories({ page, entries, quick });
page(
  'index',
  'Atom — The open-source backend for secure apps',
  'Build with a database, authentication, file storage, and APIs in one self-hosted Rust backend. Run Atom on PostgreSQL or SQLite.',
  `
  <section class="hero">
    <div class="wrap stage">
      <div class="hero-copy">
        <a class="tag" href="${git}/blob/main/LICENSE">${icon('layers')}Open-source backend <i></i> Apache 2.0</a>
        <h1>Your backend.<br><em>Secure by design.</em></h1>
        <p>Atom brings your database, authentication, file storage, and APIs under one access model. Self-host it with PostgreSQL or SQLite.</p>
        <div class="actions">${start}<a class="btn" href="#preview">${icon('console')}Explore console</a></div>
      </div>
      <div class="hardware" aria-hidden="true"></div>
    </div>
  </section>
  ${rail}
  ${story.architectureSection}
  ${story.capabilities}
  ${preview}
  ${story.decision}
  ${story.cases}
  ${story.deployments}
  ${story.run}`,
  'dashboard',
);

for (const [id, p] of entries) {
  const [kind, headline, example, next] = examples[id];
  page(
    id,
    p.name + ' — Atom',
    p.lead,
    `
    <section class="wrap split intro story-intro">
      <div><div class="kicker">${icon(id)}${p.name}</div>
      <h1>${p.title}</h1><p>${p.lead}</p>${actions(p.guides[0][1] + '/')}</div>
      ${illustration(id)}
    </section>
    ${walkthrough(id, p)}
    <section class="wrap section split">
      <div><div class="kicker">${kind}</div><h2>${headline}</h2><p>${example}</p>
      <a href="${next}.html" class="textlink">Explore ${products[next].name} ${icon('right')}</a></div>
      ${codePanel(p.samples)}
    </section>
    ${reference(id, p, docs)}
    ${rail}`,
  );
}

page(
  'security',
  'Security and policy playground — Atom',
  'Test how roles, explicit denials, and identity status affect the next authorization decision.',
  `
  <section class="wrap split intro security">
    <div><div class="kicker">${icon('security')}Policy playground</div>
      <h1>Can this device publish telemetry?</h1>
      <p>Change the device’s status or permissions in this simulation. The same token can produce a different result on the next request.</p>
      <a class="textlink" href="${docs}access-control/evaluation/">${icon('book')}How Atom evaluates access</a>
    </div>
    ${read('policy.html')}
  </section>
  ${sections(
    'How a request gets a decision',
    ['auth', 'security', 'find'],
    [
      [
        'Identify the caller',
        'A token names an identity. Atom checks whether it is active and loads the action and target object.',
      ],
      [
        'Apply current policy',
        'Atom checks roles, group membership, and direct policies. A matching deny wins. Without a matching allow, access is denied.',
      ],
      [
        'Explain the result',
        'Use authzExplain to inspect matching grants and conditions. Review the audit log to trace changes to roles or credentials.',
      ],
    ],
    [
      ['Role-based access', 'access-control/rbac'],
      ['Attribute conditions', 'access-control/abac'],
      ['Audit queries', 'queries/audit'],
    ],
  )}
  <section class="section"><div class="wrap split">
    <div><div class="kicker">Authorization</div><h2>Access changes on the next request.</h2><p>Remove a role, disable a device, or deny a specific action. Atom checks current policy even when the caller’s token is still valid.</p>
    <a class="textlink" href="${docs}queries/authz-explain/">${icon('book')}Explain a decision</a></div>
    ${codePanel([
      [
        'Access check',
        'GraphQL',
        `mutation Check($user: ID!, $file: ID!) {
  authzCheck(input: {
    subjectId: $user
    action: "read"
    resourceId: $file
  }) {
    allowed
    reason
  }
}`,
        'Use an authorized caller to check whether a user can read a file.',
      ],
    ])}
  </div></section>
  ${rail}`,
  'policy',
);

page(
  'quickstart',
  'Run Atom locally — Atom',
  'Start the local Atom development environment with Docker Compose or a SQLite database.',
  `
  <section class="wrap split intro">
    <div><div class="kicker">${icon('terminal')}Quickstart</div><h1>Run Atom locally.</h1>
      <p>Start the full stack with Docker Compose or run a single process backed by SQLite. Both serve GraphQL on port 8080.</p>
      <a class="textlink" href="${docs}quickstart/">${icon('book')}Full setup guide</a></div>
    ${codePanel(quick)}
  </section>
  <section class="band"><div class="wrap split"><div><h2>Check your server.</h2><p>Run a readiness check in a second terminal. Once Atom is ready, try a GraphQL health query.</p>
  <p class="notice">The example credentials and encryption keys are for local development only. Replace them before any shared deployment.</p></div>
  ${codePanel([
    [
      'Readiness',
      'Shell',
      'curl -f http://localhost:8080/health/ready',
      'An HTTP success response indicates the server is ready.',
    ],
    [
      'GraphQL',
      'Shell',
      `curl http://localhost:8080/graphql \\
  -H "Content-Type: application/json" \\
  -d '{"query":"{ health }"}'`,
      'This query reads the health field from the GraphQL API.',
    ],
  ])}
  </div></section>
  ${sections(
    'Build your first project',
    ['workspace', 'record', 'security'],
    [
      [
        'Create a tenant',
        'With Docker Compose, sign in at localhost:3005 using the local development credentials in your .env file. Create a tenant for your project.',
      ],
      [
        'Add a resource',
        'Open Resources in the console or use the createResource mutation. Give the record a name, kind, and tenant.',
      ],
      [
        'Test a permission',
        'Assign a role to an identity and check its access to the record. Change the role and run the same check again.',
      ],
    ],
    [
      ['Admin walkthrough', 'user-guide/quick-start'],
      ['Resource guide', 'user-guide/resources'],
      ['Check authorization', 'access-control/evaluation'],
    ],
  )}
  <section class="wrap section split"><div><div class="kicker">Next steps</div><h2>Move beyond localhost.</h2><p>Choose a persistent store for your application and plan which data needs to survive a restart.</p><a class="textlink" href="deployment.html">Explore deployment ${icon('right')}</a></div>${deploymentArt(false)}</section>`,
);

page(
  'developers',
  'Developer hub — Atom',
  'Explore the Atom APIs, follow integration guides, and choose a deployment model for your application.',
  `
  <section class="wrap hub"><div class="split"><div><div class="kicker">${icon('terminal')}Developers</div><h1>Build with Atom.</h1>
    <p>Start a local server, choose an API, and connect your first client.</p>${actions()}</div>${architecture()}</div>
    <div class="catalog">${links}</div>
  </section>
  ${sections(
    'Choose an interface',
    ['apis', 'terminal', 'branch'],
    [
      [
        'GraphQL',
        'Manage tenants, entities, records, policies, and audit queries through POST /graphql. Explore the schema in the admin playground.',
      ],
      [
        'REST',
        'Use HTTP routes for authentication, file transfer, and health checks. Publish custom routes backed by selected GraphQL operations.',
      ],
      [
        'gRPC',
        'Connect runtime services to Atom for identity resolution, authentication, and authorization checks. The local stack listens on port 8081.',
      ],
    ],
    [
      ['Architecture', 'architecture'],
      ['API endpoints', 'endpoints'],
      ['Developer tools', 'user-guide/developer'],
    ],
  )}
  <section class="wrap contracts"><h2>API contracts</h2><div class="reading">
   <a href="${git}/blob/main/apidocs/graphql-schema.graphql">GraphQL schema</a>
   <a href="${git}/blob/main/apidocs/openapi.yaml">OpenAPI specification</a>
   <a href="${git}/blob/main/proto/atom/v1/atom.proto">Protocol Buffers</a></div>
  </section>`,
);
