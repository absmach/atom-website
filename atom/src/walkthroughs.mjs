import { icon } from './components.mjs';
import { referenceArt } from './visuals.mjs';

// Illustrated examples are local fixtures. Their values never go to an Atom server.
const tag = (text, negative = false) =>
  `<span class="sample-tag${negative ? ' muted-tag' : ''}">${text}</span>`;
const heading = (id, name, detail, status) =>
  `<div class="sample-title"><span class="sample-emblem">${icon(id)}</span><div><strong>${name}</strong><small>${detail}</small></div>${status ? tag(status) : ''}</div>`;
const fields = (rows) =>
  `<dl class="field-list">${rows.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const matrix = (labels, rows) =>
  `<table class="sample-matrix"><thead><tr>${labels.map((label) => `<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const route = (nodes) =>
  `<div class="sample-route">${nodes.map(([id, text]) => `<span><b>${icon(id)}</b>${text}</span>`).join('<i aria-hidden="true"></i>')}</div>`;
const note = (text) => `<div class="sample-note">${icon('info')}<span>${text}</span></div>`;

const scenes = {
  database: [
    [
      'record',
      'Resource inspector',
      heading('record', 'Field notes', 'Northwind / Projects', 'Draft') +
        fields([
          ['Kind', 'project'],
          ['Owner', 'Mira Jensen'],
          ['Revision', '3'],
          ['Attributes', '{ "stage": "draft" }'],
        ]) +
        note('The owner identifies who the record belongs to. Access comes from policy.'),
    ],
    [
      'security',
      'Project access',
      route([
        ['users', 'Mira Jensen'],
        ['layers', 'Editors'],
        ['record', 'Field notes'],
      ]) +
        matrix(
          ['Group', 'Action', 'Result'],
          [
            ['Editors', 'read', tag('Allow')],
            ['Editors', 'write', tag('Allow')],
            ['Visitors', 'read', tag('Deny', true)],
          ],
        ) +
        note('Mira inherits the Editors grant. Visitors have no matching grant.'),
    ],
    [
      'find',
      'GraphQL result',
      heading('database', 'Projects', 'Northwind / Visible to Mira', '3 records') +
        matrix(
          ['Name', 'Stage', 'Revision'],
          [
            ['Field notes', 'Draft', '3'],
            ['Site survey', 'Published', '8'],
            ['Test report', 'Review', '4'],
          ],
        ) +
        note('The query selects projects in Northwind. The caller’s permissions narrow the result.'),
    ],
  ],
  auth: [
    [
      'key',
      'Identity profile',
      heading('users', 'Mira Jensen', 'Human / Northwind', 'Active') +
        fields([
          ['Entity ID', 'a31b…9f20'],
          ['Sign-in method', 'Password'],
          ['Group', 'Editors'],
          ['Tenant', 'Northwind'],
        ]) +
        note('A credential can change while the entity ID and group membership stay the same.'),
    ],
    [
      'auth',
      'Session claims',
      route([
        ['users', 'Mira'],
        ['auth', 'Sign in'],
        ['key', 'Access JWT'],
      ]) +
        fields([
          ['Subject · sub', 'a31b…9f20'],
          ['Session · sid', 'f047…7ae8'],
          ['Tenant · tid', 'd012…cd19'],
        ]) +
        note('The session identifies Mira. Her roles are evaluated separately at request time.'),
    ],
    [
      'security',
      'Access check',
      heading('record', 'Field notes', 'Action / Write', 'Allowed') +
        fields([
          ['Subject', 'Mira Jensen'],
          ['Group', 'Editors'],
          ['Grant', 'write'],
          ['Scope', 'Field notes'],
        ]) +
        note('Remove the grant and the next online check denies the write, even with the same token.'),
    ],
  ],
  storage: [
    [
      'storage',
      'Storage settings',
      route([
        ['console', 'Client'],
        ['storage', 'Atom'],
        ['database', 'S3 store'],
      ]) +
        fields([
          ['Storage backend', 's3'],
          ['Tenant', 'Northwind'],
          ['Object prefix', 'reports/'],
        ]) +
        note('Atom stores metadata in its database and streams file contents to the selected store.'),
    ],
    [
      'upload',
      'File resource',
      heading('record', 'plan.pdf', 'Northwind / Reports', 'Private') +
        fields([
          ['Content type', 'application/pdf'],
          ['Size', '1.8 MiB'],
          ['SHA-256', '4a7c…82de'],
          ['Owner', 'Mira Jensen'],
        ]) +
        note('GraphQL returns metadata. Download the file itself through the REST route.'),
    ],
    [
      'link',
      'Signed download',
      heading('link', 'plan.pdf', 'Time-limited access', '10 min') +
        `<div class="time-track"><div><span>Issued</span><span>5 min</span><span>Expires</span></div><i></i><div><b>14:00</b><b>14:05</b><b>14:10</b></div></div>` +
        fields([
          ['Link lifetime', '600 seconds'],
          ['File visibility', 'Private'],
        ]) +
        note('The link expires at 14:10. Team members with read access can still sign in to download.'),
    ],
  ],
  apis: [
    [
      'apis',
      'Operation editor',
      heading('apis', 'Project', 'GraphQL query', 'Draft') +
        `<pre class="sample-source"><em>query</em> Project($id: ID!) {
  resource(id: $id) {
    name
    revision
  }
}</pre>` +
        note('The project ID is a variable. The query asks for only two fields.'),
    ],
    [
      'branch',
      'Request mapping',
      heading('branch', '/api/custom/project', 'Query parameter / id', 'GET') +
        matrix(
          ['Input', 'Destination'],
          [
            ['$query.id', 'id'],
            ['$.resource.name', 'name'],
            ['$.resource.revision', 'revision'],
          ],
        ) +
        note('Map the HTTP query parameter into GraphQL, then select two values from the result.'),
    ],
    [
      'security',
      'Execution context',
      route([
        ['users', 'Partner'],
        ['apis', 'Endpoint'],
        ['database', 'Project'],
      ]) +
        fields([
          ['Execution mode', 'caller_context'],
          ['Invoke endpoint', tag('Allow')],
          ['Read project', tag('Allow')],
        ]) +
        note('The partner can run the route and read the selected project. Both checks matter.'),
    ],
  ],
  agents: [
    [
      'workspace',
      'Agent identity',
      heading('agents', 'support-agent', 'Service / Northwind', 'Active') +
        fields([
          ['Task', 'Investigate access'],
          ['Tenant', 'Northwind'],
          ['Client', 'MCP'],
          ['Transport', 'Streamable HTTP'],
        ]) +
        note('Give the assistant its own identity so its actions can be traced separately.'),
    ],
    [
      'key',
      'Token permissions',
      route([
        ['agents', 'Service'],
        ['key', 'Token'],
        ['workspace', 'Northwind'],
      ]) +
        matrix(
          ['Action', 'Owner', 'Token'],
          [
            ['read', 'Granted', tag('Allowed')],
            ['authz.check', 'Granted', tag('Allowed')],
            ['policy.manage', 'Granted', tag('Excluded', true)],
          ],
        ) +
        note(
          'A tool needs permission from both the owner and the token. This token cannot grant a role.',
        ),
    ],
    [
      'find',
      'MCP tool call',
      heading('terminal', 'authz_check', 'Subject / meter-001') +
        fields([
          ['Action', 'publish'],
          ['Resource', 'telemetry'],
          ['Result', tag('Deny', true)],
          ['Next step', 'Review audit events'],
        ]) +
        note(
          'The check returns a decision. A full policy explanation requires additional platform permissions.',
        ),
    ],
  ],
  pki: [
    [
      'pki',
      'Certificate chain',
      route([
        ['security', 'Offline root'],
        ['pki', 'Platform'],
        ['workspace', 'Tenant CA'],
      ]) +
        fields([
          ['Tenant', 'Northwind'],
          ['Issuer', 'Northwind CA'],
          ['Status', tag('Active')],
        ]) +
        note(
          'The offline root signs the platform intermediate. The tenant authority issues device certificates.',
        ),
    ],
    [
      'chip',
      'Device enrollment',
      heading('chip', 'meter-001', 'Northwind / Device', 'Enrolled') +
        fields([
          ['Protocol', 'EST'],
          ['Issuer', 'Northwind CA'],
          ['Serial number', '42:A9:11'],
          ['Fingerprint', '9d3e…be17'],
        ]) +
        note('Atom can resolve the fingerprint to the device entity and its tenant.'),
    ],
    [
      'reset',
      'Certificate inventory',
      heading('pki', 'meter-001', 'Credential history') +
        matrix(
          ['Serial number', 'Issuer', 'State'],
          [
            ['42:A9:12', 'Northwind', tag('Active')],
            ['42:A9:11', 'Northwind', tag('Revoked', true)],
          ],
        ) +
        note(
          'After moving the device to the replacement certificate, revoke the old one. The entity stays the same.',
        ),
    ],
  ],
};

export function walkthrough(id, product) {
  const stages = scenes[id];
  return `<section class="band walkthrough" id="walkthrough"><div class="wrap">
 <h2>${product.heading}</h2>
 <div class="chooser lesson">
 <div role="group" aria-label="Walkthrough steps" class="lesson-steps">
 ${product.steps
   .map(
     (
       [title, text],
       i,
     ) => `<button data-choice="${i}" aria-pressed="${i === 0}" aria-controls="stage-${i}">
 <span class="step-emblem">${icon(stages[i][0])}</span><span><strong>${title}</strong><span>${text}</span></span>${icon('right')}</button>`,
   )
   .join('')}
 </div>
 <div class="stage-preview" aria-live="polite">
 ${stages
   .map(
     ([, label, body], i) => `<div id="stage-${i}" data-panel="${i}" ${i ? 'hidden' : ''}>
 <p class="step-caption">${product.steps[i][1]}</p>
 <div class="sample-window"><div class="sample-bar">${icon(id)}${label}<small>Example</small></div>
 <div class="sample-body">${body}</div></div></div>`,
   )
   .join('')}
 </div></div>
 </div></section>`;
}

// Each reference pairs the implementation details with a small annotated diagram.
const references = {
  database: {
    title: 'Which records reach the client?',
    layers: [
      ['workspace', 'Northwind', 'Tenant'],
      ['layers', 'Projects', 'Kind'],
      ['find', 'Drafts', 'Attribute'],
      ['security', 'Visible drafts', 'Policy'],
    ],
    items: [
      [
        'record',
        'Model a record',
        'Use a free-form kind such as <code>project</code>. A name and alias identify it for people, while a stable ID lets another service refer to it even after a rename.',
      ],
      [
        'layers',
        'Organize overlapping collections',
        'A resource can belong to several object groups. Put a draft in both “Field work” and “Q3 review” without duplicating it or keeping two versions in sync.',
      ],
      [
        'find',
        'Filter inside the query',
        'Combine <code>tenantId</code> and <code>kind</code> with <code>attributesContains</code> to find drafts. Use <code>limit</code> and <code>offset</code> to page through the results.',
      ],
      [
        'history',
        'Detect a change',
        'Request <code>revision</code> alongside the record ID. A client can compare the returned revision with the one it last displayed and refresh the record when it changes.',
      ],
    ],
  },
  auth: {
    title: 'What changes after sign-in?',
    layers: [
      ['users', 'Mira Jensen', 'Entity'],
      ['key', 'Password', 'Credential'],
      ['auth', 'Session', 'Sign-in'],
      ['security', 'Read project', 'Policy check'],
    ],
    items: [
      [
        'key',
        'Rotate one credential',
        'An entity can hold several credentials. A device can switch to a new certificate while its identity and memberships stay intact. Retire the old credential after the switch.',
      ],
      [
        'auth',
        'Read the identity claims',
        'A signed JWT identifies the entity in <code>sub</code> and the session in <code>sid</code>. For a tenant identity, <code>tid</code> identifies the workspace. The default access token lifetime is one hour.',
      ],
      [
        'reset',
        'Renew a session',
        'With refresh tokens enabled, exchanging one returns a fresh pair. The old refresh token stops working, and rotation keeps the original absolute expiry date.',
      ],
      [
        'security',
        'End access precisely',
        'Revoke one session to invalidate its tokens when Atom verifies them. To remove an action while keeping the user signed in, change the relevant grant instead.',
      ],
    ],
  },
  storage: {
    title: 'Where does a file live?',
    layers: [
      ['record', 'plan.pdf', 'Upload'],
      ['database', 'Metadata', 'Atom database'],
      ['storage', 'File bytes', 'Blob store'],
      ['link', 'Download', 'Access check'],
    ],
    items: [
      [
        'record',
        'Inspect before downloading',
        'Read <code>Resource.file</code> through GraphQL to get the content type, size, SHA-256 digest and public flag. A document list can show those details without transferring the files.',
      ],
      [
        'upload',
        'Set limits per deployment',
        'The default upload limit is 25 MiB. Configure <code>ATOM_FILE_MAX_BYTES</code> for individual files and <code>ATOM_FILE_TENANT_QUOTA_BYTES</code> for the total a tenant can keep.',
      ],
      [
        'reset',
        'Replace bytes at the same URL',
        'Send a <code>PUT</code> to the existing file route. The resource ID stays the same and changed contents produce a new ETag. Clients can check it with <code>If-None-Match</code>.',
      ],
      [
        'history',
        'Restore a deleted file',
        'A soft delete retains the bytes so the resource can be restored. Purging it queues the old object for removal by a background worker.',
      ],
    ],
  },
  apis: {
    title: 'What happens on each call?',
    layers: [
      ['terminal', 'HTTP request', 'GET'],
      ['security', 'Invoke route', 'Permission'],
      ['apis', 'GraphQL', 'Operation'],
      ['record', 'JSON fields', 'Response'],
    ],
    items: [
      [
        'security',
        'Check the caller',
        'Only active endpoints take requests. The caller must be allowed to execute the route. An authenticated caller without the required grant receives <code>403 Forbidden</code>.',
      ],
      [
        'record',
        'Validate a request body',
        'For a route that accepts JSON, define a request schema. Invalid bodies return <code>400 Bad Request</code> before GraphQL runs. The schema covers the body only.',
      ],
      [
        'branch',
        'Supply the variables',
        'Map a parameter such as <code>$query.id</code> to the GraphQL variable <code>id</code>. A route can also take the tenant from <code>$auth.tenantId</code> when the caller belongs to a tenant.',
      ],
      [
        'apis',
        'Select response fields',
        'Use <code>$.resource.name</code> to return a project name under your chosen key. A missing selector returns null. An empty mapping passes through the full GraphQL data object.',
      ],
    ],
  },
  agents: {
    title: 'Which tools can the agent use?',
    layers: [
      ['agents', 'Support agent', 'Identity'],
      ['key', 'Scoped token', 'Permissions'],
      ['terminal', 'MCP tool', 'Request'],
      ['security', 'Access check', 'Decision'],
    ],
    items: [
      [
        'find',
        'Look up a resource',
        'List and get tools need <code>read</code> on the objects. An agent in one workspace can find the device and channel IDs it needs for a check.',
      ],
      [
        'security',
        'Check a permission',
        'Use <code>authz_check</code> with <code>authz.check</code> in the subject’s tenant. A full explanation with <code>authz_explain</code> requires platform-level <code>policy.manage</code> or <code>manage</code>.',
      ],
      [
        'history',
        'Read tenant audit events',
        'Pass <code>tenantId</code> to <code>list_audit_logs</code> and allow read access to that tenant’s audit log. A request without a tenant ID asks for platform access.',
      ],
      [
        'users',
        'Keep role changes separate',
        'The <code>assign_role</code> tool needs policy management permission. Leave that action out of the support token so an operator can review and apply the change.',
      ],
    ],
  },
  pki: {
    title: 'How does a certificate identify a device?',
    layers: [
      ['chip', 'Device', 'Client'],
      ['pki', 'Certificate', 'mTLS'],
      ['find', 'Resolve leaf', 'Atom gRPC'],
      ['users', 'Entity + tenant', 'Identity'],
    ],
    items: [
      [
        'security',
        'Keep the root offline',
        'Import the root’s public certificate into Atom. The root operator signs the platform intermediate offline. Atom can then provision an issuing authority for each tenant.',
      ],
      [
        'chip',
        'Enroll from the device',
        'A client can submit a certificate signing request through native enrollment or EST. Re-enrollment lets it request a replacement before the current certificate expires.',
      ],
      [
        'find',
        'Resolve the presented certificate',
        'A runtime service can supply the leaf certificate, its SHA-256 fingerprint, or the issuer fingerprint with the serial number. Atom returns the associated entity and tenant.',
      ],
      [
        'history',
        'Check revocation by issuer',
        'Each leaf points to its issuer. Clients can use the published CRL or OCSP address for that authority, even after a new issuer takes over signing.',
      ],
    ],
  },
};

export function reference(id, product, docs) {
  const { title, layers, items } = references[id];
  return `<section class="band reference"><div class="wrap">
 <div class="reference-layout">
 <div><h2>${title}</h2>${referenceArt(id, layers)}</div>
 <div class="reference-items">${items.map(([symbol, h, p]) => `<article>${icon(symbol)}<div><h3>${h}</h3><p>${p}</p></div></article>`).join('')}</div>
 </div>
 <div class="reading">${product.guides.map(([title, path]) => `<a href="${docs}${path}/">${icon('book')}${title}</a>`).join('')}</div></div></section>`;
}
