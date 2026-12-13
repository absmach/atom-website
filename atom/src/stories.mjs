import { actions, codePanel, docs, git, icon, sections, start } from './components.mjs';
import { illustration, orbit, architecture, deploymentArt } from './visuals.mjs';

export const examples = {
  database: [
    'A project workspace',
    'Keep drafts inside the right organization.',
    'Give each customer a tenant. A draft can belong to a person and still be visible to a project group. Query the collection using the signed-in user’s permissions.',
    'auth',
  ],
  auth: [
    'User sessions',
    'Follow a sign-in to its session.',
    'Sign in with a password and keep the returned session ID. Use it to look up the session’s expiry and check whether it has been revoked.',
    'pki',
  ],
  storage: [
    'Document sharing',
    'Share a report for ten minutes.',
    'Upload the report once. Team members can download it with their own credentials. For an outside reviewer, generate a signed link with a short expiry. Anyone who has that link can use it until it expires.',
    'database',
  ],
  apis: [
    'API Builder',
    'Give a partner one route.',
    'Map a project ID from the query string to a GraphQL variable. Return just the name and revision. Test with the partner’s identity in a development tenant before rolling out the route.',
    'auth',
  ],
  agents: [
    'Access investigation',
    'Check access from an MCP client.',
    'Connect a support agent with a token limited to one tenant. Ask whether meter-001 can publish to telemetry. An operator can then investigate the policy behind the decision.',
    'apis',
  ],
  pki: [
    'Fleet operations',
    'Find certificates due for renewal.',
    'Query the inventory by tenant, then inspect the serial number and fingerprint for a device. Issue a replacement before the expiry date and revoke the retired certificate.',
    'auth',
  ],
};

const casePreviews = {
  saas: {
    icon: 'layers',
    steps: ['workspace', 'users', 'security'],
    copy: 'Give each client a tenant. An editor can update drafts in one workspace and review selected files in another, all with the same account.',
  },
  iot: {
    icon: 'chip',
    steps: ['pki', 'layers', 'chip'],
    copy: 'Grant a group of meters permission to publish to one channel. Disable a retired meter and the broker’s next online check denies it while the rest keep reporting.',
  },
  support: {
    icon: 'agents',
    steps: ['agents', 'key', 'find'],
    copy: 'Give a support assistant a scoped token to check whether a device can publish and read the customer’s audit log. An operator keeps control of role changes.',
  },
  internal: {
    icon: 'terminal',
    steps: ['record', 'apis', 'security'],
    copy: 'Turn a saved GraphQL query into an HTTP route for finance. Return the export status and revision for jobs the caller can read.',
  },
};
const scenarios = [
  [
    'saas',
    'Multi-tenant SaaS',
    'A workspace for each customer.',
    'A design studio serves two clients. Both have a project called Spring, but each client should see only their own drafts and files.',
    'database',
    [
      [
        'Create two tenants',
        'Use one tenant per client. Store each project as a resource with a name, owner and stage.',
      ],
      [
        'Invite collaborators',
        'Grant an editor role inside the first tenant. Give reviewers read access to selected documents.',
      ],
      [
        'Check the boundary',
        'List projects as an editor, then repeat as a reviewer. Check access to a draft in the other tenant.',
      ],
    ],
    ['auth', 'database', 'storage'],
  ],
  [
    'iot',
    'Connected devices',
    'Give a meter one place to publish.',
    'A fleet operator wants meters to send readings to a telemetry channel. A retired meter should lose access as soon as the operator disables it.',
    'pki',
    [
      ['Enroll each device', 'Issue a client certificate and associate it with the device entity.'],
      [
        'Authorize the channel',
        'Put meters in a group and grant publish on the telemetry channel. The broker asks Atom to check the action.',
      ],
      [
        'Retire a meter',
        'Disable its identity. The next online check denies publication while the rest of the group keeps working.',
      ],
    ],
    ['pki', 'auth', 'security'],
  ],
  [
    'support',
    'AI assistants',
    'Investigate a ticket without changing access.',
    'A customer asks why a device stopped publishing. A support assistant can confirm the denial and collect relevant audit events for an operator.',
    'agents',
    [
      [
        'Choose the owner',
        'Create a service identity for support and grant only the read and access-check permissions it needs.',
      ],
      [
        'Connect the assistant',
        'Limit a token to the customer’s tenant. Use that token for the MCP connection.',
      ],
      [
        'Review the decision',
        'Look up the device and channel. Run an access check and send the result to an operator with permission to inspect the matching rules.',
      ],
    ],
    ['agents', 'apis', 'security'],
  ],
  [
    'internal',
    'Internal tools',
    'Publish a small reporting API.',
    'Finance needs the status of an export job. Give the team a stable HTTP route backed by a GraphQL query.',
    'apis',
    [
      [
        'Model the job',
        'Use a resource to store the job status and its latest revision. Assign an owner to the record.',
      ],
      [
        'Define the response',
        'Map the job identifier into a saved query. Return only the fields the reporting tool needs.',
      ],
      [
        'Check both permissions',
        'Configure the route to run as the caller. Test who can invoke it and which records that caller can read.',
      ],
    ],
    ['apis', 'database', 'auth'],
  ],
];

export function stories({ page, entries, quick }) {
  const link = (href, text) => `<a class="textlink" href="${href}">${text} ${icon('right')}</a>`;
  const intro = (kicker, heading, copy, buttons, art) =>
    `<section class="wrap split intro story-intro"><div><div class="kicker">${kicker}</div><h1>${heading}</h1><p>${copy}</p>${buttons}</div>${art}</section>`;
  const closer = (heading) =>
    `<section class="wrap closing"><h2>${heading}</h2>${actions('quickstart/')}</section>`;
  const names = Object.fromEntries(entries.map(([id, p]) => [id, p.name]));
  const related = (ids) =>
    `<div class="reading">${ids.map((id) => `<a href="${id}.html">${icon(id)}${names[id] || 'Policy playground'}</a>`).join('')}</div>`;
  const chooser = (
    name,
    options,
  ) => `<div class="chooser"><div role="group" aria-label="${name}" class="choices">${options.map(([label, , glyph], i) => `<button aria-pressed="${i === 0}" data-choice="${i}">${glyph ? icon(glyph) : ''}${label}</button>`).join('')}</div>
 ${options.map(([, html], i) => `<div data-panel="${i}" ${i ? 'hidden' : ''}>${html}</div>`).join('')}</div>`;
  const capabilities = `<section class="band explore"><div class="wrap">
 <div class="kicker">Capabilities</div><h2>What can you build with Atom?</h2>
 ${chooser(
   'Choose a product',
   entries.map(([id, p]) => [
     p.name,
     `<div class="split feature">
 <div><h3>${p.title}</h3><p>${p.lead}</p>${link(id + '.html', 'Explore ' + p.name)}</div>${illustration(id)}</div>`,
     id,
   ]),
 )}
 </div></section>`;
  const deployments = `<section class="band explore"><div class="wrap">
 <div class="kicker">Deployment</div><h2>Where will Atom run?</h2>
 ${chooser('Deployment options', [
   [
     'Local SQLite',
     `<div class="split feature"><div><h3>One process, one file.</h3><p>Start a development server or run on a gateway with local storage. SQLite keeps the database on the same host as Atom.</p>${link('deployment.html#compare', 'Compare deployments')}</div>${deploymentArt(false)}</div>`,
     'chip',
   ],
   [
     'Shared PostgreSQL',
     `<div class="split feature"><div><h3>One database across replicas.</h3><p>Run multiple Atom processes against an external PostgreSQL database. Replace a process while committed records, policies and sessions stay in the database.</p>${link('deployment.html#compare', 'Compare deployments')}</div>${deploymentArt(true)}</div>`,
     'database',
   ],
 ])}</div></section>`;
  const cases = `<section class="wrap section case-index"><div class="kicker">Use cases</div><h2>Start with your application.</h2>
    <div class="case-list">${scenarios
      .map(
        ([slug, label, title, , , steps]) => `
      <details>
        <summary>${icon(casePreviews[slug].icon)}<strong>${label}</strong><span>${title}</span>${icon('chevron')}</summary>
        <div class="case-preview">
          <p>${casePreviews[slug].copy}</p>
          <ol class="case-flow">${steps
            .map(([step], n) => `<li><span>${icon(casePreviews[slug].steps[n])}</span>${step}</li>`)
            .join('')}</ol>
          <a class="textlink" href="use-cases.html#${slug}" aria-label="View full walkthrough for ${label}">View full walkthrough ${icon('right')}</a>
        </div>
      </details>`,
      )
      .join('')}</div></section>`;
  const architectureSection = `<section class="wrap section split architecture"><div><div class="kicker">How Atom works</div><h2>One access model across your stack.</h2><p>A user reads a record. A device publishes a reading. An agent looks up an event. Atom checks who’s asking, what they want to do, and which resource they need.</p>${link('platform.html', 'Explore the platform')}</div>${architecture()}</section>`;
  const decision = `<section class="band"><div class="wrap split">
 <div><div class="kicker">Online authorization</div><h2>Same token.<br><em>Different decision.</em></h2><p>Remove the publisher role from this sample device. Atom checks current permissions on the next request, even while the device’s token is still valid.</p>${link('security.html', 'Try the policy playground')}</div>
 <div class="decision"><div class="decision-title">${icon('security')}Access check <small>Simulation</small></div>
 <div class="journey"><span>${icon('chip')}meter-001</span><i></i><span>${icon('auth')}publish</span><i></i><span>${icon('layers')}telemetry</span></div>
 <div class="result" role="status"><strong>Allow</strong><span>The publisher role grants access.</span></div>
 <button class="btn" data-role-toggle>Remove publisher role</button></div></div></section>`;
  const run = `<section class="wrap section split"><div><div class="kicker">Quickstart</div><h2>Run Atom locally.</h2><p>Start with a full development stack or a single Rust process. Then create a tenant and check your first permission.</p>${start}</div>${codePanel(quick)}</section>`;

  page(
    'platform',
    'Platform — Atom',
    'See how Atom connects identities, resources and permissions across your application.',
    intro(
      'The platform',
      'How Atom makes an <em>access decision.</em>',
      'Every request starts with three questions. Who is making it? What are they trying to do? Which resource are they acting on?',
      `<div class="actions"><a href="security.html" class="btn primary">${icon('security')}Test a policy</a><a href="${docs}architecture/" class="btn">Architecture docs</a></div>`,
      architecture(),
    ) +
      sections(
        'Follow a single request',
        ['chip', 'security', 'check'],
        [
          [
            'Identity',
            'A device presents a certificate to your broker. The broker resolves it to an Atom entity, meter-001.',
          ],
          [
            'Policy',
            'The broker asks if meter-001 can publish to telemetry. Atom checks the device, its groups, the channel and the current grants.',
          ],
          [
            'Enforcement',
            'The broker uses the decision to accept or reject the message. An operator can inspect the matching policies with an explanation query.',
          ],
        ],
        [
          ['Identity model', 'architecture/data-model'],
          ['Policy evaluation', 'access-control/evaluation'],
          ['Explain a decision', 'queries/authz-explain'],
        ],
      ) +
      `<section class="wrap section split"><div><div class="kicker">Multi-tenancy</div><h2>Where does a grant apply?</h2><p>A tenant groups identities and resources for a customer or project. Within that boundary, choose how broadly a permission should apply.</p>${link('use-cases.html#saas', 'See a workspace example')}</div>
 <div class="scope-list">${[
   ['Tenant', 'All projects in Northwind'],
   ['Object type', 'All documents in Northwind'],
   ['Object', 'Only the field-notes document'],
 ]
   .map(
     ([key, value], i) =>
       `<div>${icon(['workspace', 'layers', 'book'][i])}<div><strong>${key}</strong><p>${value}</p></div></div>`,
   )
   .join('')}</div></section>` +
      capabilities +
      closer('See it in your own application.'),
  );

  page(
    'use-cases',
    'Use cases — Atom',
    'Examples for SaaS teams, connected devices, AI assistants and internal applications.',
    `<section class="wrap case-hero"><div class="kicker">Use cases</div><h1>What are you <em>building?</em></h1>
 <nav class="case-nav" aria-label="Use cases">${scenarios.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav></section>` +
      scenarios
        .map(
          (
            [id, label, title, lead, art, steps, ids],
            i,
          ) => `<section class="case-story ${i % 2 ? 'section' : 'band'}" id="${id}"><div class="wrap">
 <div class="split"><div><div class="kicker">0${i + 1} / ${label}</div><h2>${title}</h2><p>${lead}</p></div>${illustration(art)}</div>
 <div class="steps">${steps.map(([h, p], index) => `<article><div class="step-emblem">${icon(casePreviews[id].steps[index])}</div><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>${related(ids)}</div></section>`,
        )
        .join('') +
      closer('Try it with your own data.'),
  );

  page(
    'deployment',
    'Deployment — Atom',
    'Choose SQLite for a single host or PostgreSQL for multiple replaceable Atom processes.',
    intro(
      'Self-hosting',
      'One binary. <em>Two ways to run it.</em>',
      'Use the same APIs and authorization rules on a gateway or behind a load balancer. Choose the database based on how many processes need to write to it.',
      `<div class="actions"><a class="btn primary" href="#compare">Compare options</a><a class="btn" href="quickstart.html">Quickstart</a></div>`,
      deploymentArt(true),
    ) +
      `<section class="band" id="compare"><div class="wrap"><h2>Choose your database.</h2><div class="comparison">
 ${[
   [
     'SQLite',
     false,
     'One process on one host. Use a local disk for development, appliances or small installations.',
     'sqlite:///var/lib/atom/atom.db',
     'sqlite',
   ],
   [
     'PostgreSQL',
     true,
     'Multiple processes can share an external database. Use it for shared infrastructure and higher write volume.',
     'postgres://user:pass@host/atom',
     'stateless',
   ],
 ]
   .map(
     ([title, many, p, uri, guide]) =>
       `<article>${deploymentArt(many)}<h3>${title}</h3><p>${p}</p><code>${uri}</code>${link(docs + 'operations/' + guide + '/', title + ' guide')}</article>`,
   )
   .join('')}</div></div></section>` +
      sections(
        'What survives a restart?',
        ['database', 'storage', 'key'],
        [
          [
            'Application state',
            'The database holds identities, policies, sessions and committed events. Preserve the SQLite file or the external PostgreSQL database.',
          ],
          [
            'File contents',
            'File metadata lives in Atom. Keep the actual bytes in a persistent volume or in your configured object store.',
          ],
          [
            'Keys and configuration',
            'Keep encryption keys and issuer settings consistent across deployments. Preserve any separate certificate authority keys or hardware-backed key storage.',
          ],
        ],
        [
          ['SQLite operations', 'operations/sqlite'],
          ['Stateless deployment', 'operations/stateless'],
          ['File storage', 'operations/file-storage'],
        ],
      ) +
      run,
  );

  page(
    'about',
    'About Atom — Abstract Machines',
    'Why Abstract Machines built Atom for Magistrala and how its open-source projects work together.',
    intro(
      'About Atom',
      'Who gets to<br><em>do what?</em>',
      'We built Atom to answer that question for every person, device and service in Magistrala. Today you can use the same Rust backend in your own applications.',
      `<div class="actions"><a class="btn primary" href="${git}">${icon('github')}View on GitHub</a><a href="#team" class="btn">Meet the team</a></div>`,
      orbit(),
    ) +
      `<section class="band"><div class="wrap editorial"><div><div class="kicker">Our starting point</div><h2>It started with a device.</h2></div>
 <div><p>A meter connects to a broker. It has a valid certificate. Can it publish to a particular channel? What happens if an operator removes that permission while the meter is still connected?</p>
 <p>These are everyday questions in Magistrala, our open-source IoT platform. We wanted the broker, the API and the dashboard to agree on the answer.</p>
 <p>That’s why Atom separates identity from permission. A token identifies the caller. An online check evaluates the current policy when the application asks for a decision.</p>
 ${link('platform.html', 'How Atom works')}</div></div></section>
 <section class="wrap section editorial" id="team">
 <div><img class="company-mark" src="assets/abstract-machines.svg" alt="Abstract Machines"><p class="location">Paris, France</p></div>
 <div><h2>The people behind Atom.</h2><p>We’re Abstract Machines, an engineering team with roots in telecom, network protocols and distributed systems. We started Magistrala in 2015. Today we maintain Atom, FluxMQ and Magistrala as open-source projects.</p>
 <p>Our work spans gateways in the field and services in the cloud. Those environments shaped two choices in Atom. It runs as a single binary, and the same access rules work with SQLite and PostgreSQL.</p>
 ${link('https://www.absmach.eu/', 'Visit Abstract Machines')}</div></section>
 <section class="band"><div class="wrap"><div class="kicker">Open source</div><h2>Three projects, one team.</h2>
 <div class="family">${[
   [
     'Atom',
     'atom',
     'Identity and access',
     'Checks credentials, evaluates policies and manages certificates.',
     'platform.html',
     'Explore Atom',
   ],
   [
     'FluxMQ',
     'fluxmq',
     'Messaging',
     'Moves messages between devices and applications. It can ask Atom to authorize a client.',
     'https://fluxmq.absmach.eu/',
     'Explore FluxMQ',
   ],
   [
     'Magistrala',
     'magistrala',
     'IoT platform',
     'Combines device management, messaging, rules and dashboards in one platform.',
     'https://magistrala.absmach.eu/',
     'Explore Magistrala',
   ],
 ]
   .map(
     ([name, id, sub, text, url, action]) =>
       `<article><h3><img src="assets/${id}.svg" alt="" class="family-${id}">${name}</h3><strong>${sub}</strong><p>${text}</p>${link(url, action)}</article>`,
   )
   .join('')}</div>
 <div class="reading"><a href="${git}/blob/main/LICENSE">${icon('book')}Apache 2.0 license</a><a href="${git}/issues">${icon('github')}Report an issue</a></div></div></section>
 <section class="wrap closing"><h2>Building with Atom?</h2><div class="actions">${start}<a class="btn" href="mailto:info@absmach.eu">Contact our team ${icon('external')}</a></div></section>`,
  );
  return { architectureSection, capabilities, deployments, cases, decision, run };
}
