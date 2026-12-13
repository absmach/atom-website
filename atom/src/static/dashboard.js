// Read-only sample workspaces. Only local fixture data is used in the markup.
(() => {
  const tenants = [
    {
      entities: [
        ['Mira Jensen', 'Human', 'Active'],
        ['meter-001', 'Device', 'Active'],
        ['meter-002', 'Device', 'Active'],
        ['weekly-export', 'Service', 'Active'],
        ['field-monitor', 'Application', 'Disabled'],
        ['Ravi Patel', 'Human', 'Active'],
        ['backup', 'Workload', 'Active'],
        ['Eva Smith', 'Human', 'Active'],
        ['Priya Shah', 'Human', 'Active'],
        ['acme-data-ingest', 'Service', 'Active'],
        ['gateway-04', 'Device', 'Active'],
        ['Frank Liu', 'Human', 'Disabled'],
        ['sensor-03', 'Device', 'Active'],
        ['sensor-04', 'Device', 'Disabled'],
        ['Grace Walker', 'Human', 'Active'],
        ['event-router', 'Service', 'Active'],
        ['Henry Park', 'Human', 'Active'],
        ['api-gateway', 'Service', 'Active'],
        ['Nora Diaz', 'Human', 'Active'],
        ['Ada Klein', 'Human', 'Active'],
      ],
      groups: [
        ['Field operators', 'Active', 'Mira Jensen, Ravi Patel, Eva Smith'],
        ['Engineers', 'Active', 'Priya Shah, Grace Walker, Ada Klein'],
        ['Floor sensors', 'Active', 'meter-001, meter-002, sensor-03'],
        ['Compliance', 'Active', 'Henry Park, Nora Diaz'],
        ['Legacy devices', 'Inactive', 'sensor-04, field-monitor'],
      ],
      resources: [
        ['telemetry-stream', 'Channel', 'meter-001'],
        ['financial-reports', 'Document', 'Mira Jensen'],
        ['sensor-events', 'Channel', 'meter-002'],
        ['engineering-wiki', 'Document', 'Priya Shah'],
        ['warehouse-etl', 'Pipeline', 'acme-data-ingest'],
        ['internal-api', 'API', 'api-gateway'],
        ['field-notes', 'Document', 'Ravi Patel'],
        ['export-job', 'Pipeline', 'weekly-export'],
        ['alerts', 'Channel', 'event-router'],
      ],
      roles: [
        ['Administrator', 'Manage tenant access', 'read, write, delete, publish, execute'],
        ['Operator', 'Monitor field devices', 'read, publish'],
        ['Auditor', 'Review reports and events', 'read'],
        ['Developer', 'Build data pipelines', 'read, write, execute'],
        ['Publisher', 'Send telemetry', 'publish'],
      ],
      policies: [
        ['Floor sensors', 'Publisher', 'telemetry-stream', 'Allow'],
        ['Compliance', 'Auditor', 'financial-reports', 'Allow'],
        ['Henry Park', 'delete', 'financial-reports', 'Deny'],
        ['Engineers', 'Developer', 'Tenant', 'Allow'],
        ['Field operators', 'Operator', 'Tenant', 'Allow'],
        ['weekly-export', 'execute', 'export-job', 'Allow'],
        ['Ravi Patel', 'delete', 'field-notes', 'Deny'],
        ['Mira Jensen', 'Administrator', 'Tenant', 'Allow'],
        ['backup', 'read', 'field-notes', 'Allow'],
        ['event-router', 'publish', 'alerts', 'Allow'],
        ['api-gateway', 'read', 'internal-api', 'Allow'],
        ['acme-data-ingest', 'execute', 'warehouse-etl', 'Allow'],
      ],
      audit: [
        [
          'authz.check',
          'meter-001',
          'Allow',
          '14:32:08',
          'Publish to telemetry-stream',
          'Floor sensors has the Publisher role.',
        ],
        [
          'authz.check',
          'Henry Park',
          'Deny',
          '14:31:54',
          'Delete financial-reports',
          'A policy explicitly denies delete on this document.',
        ],
        [
          'auth.login',
          'Mira Jensen',
          'Allow',
          '14:30:12',
          'Sign in',
          'The account is active and the credentials matched.',
        ],
        [
          'authz.check',
          'weekly-export',
          'Allow',
          '14:28:01',
          'Execute export-job',
          'A direct policy grants execute on this pipeline.',
        ],
        ['auth.login', 'field-monitor', 'Deny', '14:22:05', 'Sign in', 'The application is disabled.'],
        [
          'authz.check',
          'Ravi Patel',
          'Deny',
          '14:18:42',
          'Delete field-notes',
          'A policy explicitly denies delete on this document.',
        ],
        [
          'authz.check',
          'backup',
          'Allow',
          '14:17:12',
          'Read field-notes',
          'A direct policy grants read on this document.',
        ],
        [
          'authz.check',
          'event-router',
          'Allow',
          '14:16:59',
          'Publish to alerts',
          'A direct policy grants publish on this channel.',
        ],
      ],
    },
    {
      entities: [
        ['Sam Park', 'Human', 'Active'],
        ['catalog-agent', 'Service', 'Active'],
        ['image-resizer', 'Workload', 'Active'],
        ['studio', 'Application', 'Active'],
        ['Lina Torres', 'Human', 'Active'],
        ['preview-bot', 'Service', 'Disabled'],
        ['poster-printer', 'Device', 'Active'],
        ['publish-job', 'Workload', 'Active'],
        ['Alex Reed', 'Human', 'Active'],
        ['thumbnail-job', 'Workload', 'Active'],
      ],
      groups: [
        ['Editors', 'Active', 'Sam Park, Lina Torres'],
        ['Media workers', 'Active', 'image-resizer, thumbnail-job, publish-job'],
        ['Reviewers', 'Active', 'Alex Reed'],
      ],
      resources: [
        ['campaign', 'Project', 'Sam Park'],
        ['collection', 'Catalog', 'catalog-agent'],
        ['banner.png', 'File', 'image-resizer'],
        ['showcase', 'Project', 'Lina Torres'],
        ['cover.jpg', 'File', 'thumbnail-job'],
        ['logo.svg', 'File', 'Sam Park'],
      ],
      roles: [
        ['Editor', 'Update projects and files', 'read, write'],
        ['Viewer', 'Browse media', 'read'],
        ['Publisher', 'Publish media', 'read, publish'],
      ],
      policies: [
        ['Editors', 'Editor', 'Tenant', 'Allow'],
        ['catalog-agent', 'read', 'collection', 'Allow'],
        ['Media workers', 'Publisher', 'campaign', 'Allow'],
        ['Reviewers', 'Viewer', 'Tenant', 'Allow'],
        ['Alex Reed', 'write', 'campaign', 'Deny'],
        ['image-resizer', 'write', 'banner.png', 'Allow'],
      ],
      audit: [
        [
          'authz.check',
          'image-resizer',
          'Allow',
          '10:09:17',
          'Write banner.png',
          'A direct policy grants write on this file.',
        ],
        [
          'auth.login',
          'Sam Park',
          'Allow',
          '10:08:34',
          'Sign in',
          'The account is active and the credentials matched.',
        ],
        [
          'authz.check',
          'catalog-agent',
          'Allow',
          '10:07:52',
          'Read collection',
          'A direct policy grants read on this catalog.',
        ],
        [
          'authz.check',
          'Alex Reed',
          'Deny',
          '10:06:13',
          'Write campaign',
          'A policy explicitly denies write on this project.',
        ],
        [
          'authz.check',
          'publish-job',
          'Allow',
          '10:04:24',
          'Publish campaign',
          'Media workers has the Publisher role.',
        ],
      ],
    },
  ];
  const dashboard = $('.dashboard');
  const workspace = $('.dashbar select');
  const mobileView = $('.mobile-view select');
  const screen = $('.screen');
  const dialog = $('.console-dialog');
  const expand = $('.enlarge');
  const views = [...document.querySelectorAll('.views button')];
  const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const badge = (value) =>
    `<span class="status ${['Deny', 'Disabled', 'Inactive'].includes(value) ? 'negative' : ''}">${value}</span>`;
  const unique = (rows, col) => [...new Set(rows.map((row) => row[col]))];
  const count = (rows, col, value) => rows.filter((row) => row[col] === value).length;
  const columns = {
    entities: ['Name', 'Kind', 'Status'],
    groups: ['Name', 'Status', 'Members'],
    resources: ['Name', 'Kind', 'Owner'],
    roles: ['Name', 'Description', 'Capabilities'],
    policies: ['Subject', 'Grant', 'Scope', 'Effect'],
    audit: ['Event', 'Entity', 'Outcome', 'Time (UTC)', 'Action', 'Reason'],
  };
  const filters = { entities: 1, groups: 1, resources: 1, policies: 3, audit: 2 };
  const size = 6;
  let view = 'dashboard',
    page = 0;
  const tenant = () => tenants[workspace.selectedIndex];

  function summaryCards() {
    const { entities, groups, resources, roles, policies } = tenant();
    const stats = [
      [
        'entities',
        'Entities',
        'auth',
        entities,
        count(entities, 2, 'Active') + ' active · ' + count(entities, 2, 'Disabled') + ' disabled',
      ],
      [
        'groups',
        'Groups',
        'users',
        groups,
        count(groups, 1, 'Active') + ' active · ' + count(groups, 1, 'Inactive') + ' inactive',
      ],
      ['resources', 'Resources', 'layers', resources, unique(resources, 1).length + ' resource kinds'],
      ['roles', 'Roles', 'security', roles, policies.length + ' policy bindings'],
    ];
    return `<div class="stats">${stats
      .map(
        ([id, label, glyph, rows, detail]) => `<button data-go="${id}">
 <span>${label}${icon(glyph)}</span><b>${rows.length}</b><small>${detail}</small></button>`,
      )
      .join('')}</div>`;
  }
  function breakdown(rows) {
    return unique(rows, 1)
      .map((label) => [label, count(rows, 1, label)])
      .sort((a, b) => b[1] - a[1]);
  }
  function entityMix() {
    const { entities } = tenant();
    const kinds = breakdown(entities);
    let start = 0;
    const arcs = kinds
      .map(([type, n], i) => {
        const length = (n * 100) / entities.length;
        const arc = `<circle data-go="entities" data-filter="${type}" cx="60" cy="60" r="50" pathLength="100" stroke="var(--plot-${i})" stroke-dasharray="${length - 0.65} 100" stroke-dashoffset="-${start}" />`;
        start += length;
        return arc;
      })
      .join('');
    return `<section class="plot"><h4>Entity mix</h4>
 <div class="mix"><div class="ring" aria-hidden="true"><svg viewBox="0 0 120 120">${arcs}</svg>
 <b>${entities.length}</b><span>Entities</span></div>
 <div class="legend">${kinds.map(([type, n], i) => `<button data-go="entities" data-filter="${type}"><i style="background:var(--plot-${i})"></i>${type}s<b>${n}</b></button>`).join('')}</div></div></section>`;
  }
  // The legend gives keyboard users the same controls as the chart segments.
  function emphasizeKind(type) {
    const ring = $('.ring');
    if (!ring) return;
    const n = type ? count(tenant().entities, 1, type) : tenant().entities.length;
    ring.querySelector('b').textContent = n;
    ring.querySelector('span').textContent = type ? type + (n === 1 ? '' : 's') : 'Entities';
    for (const item of screen.querySelectorAll('.mix [data-filter]')) {
      item.classList.toggle('emphasized', item.dataset.filter === type);
    }
  }
  function resourcesChart() {
    const kinds = breakdown(tenant().resources);
    const max = Math.max(4, kinds[0][1] + 1);
    return `<section class="plot"><h4>Resource kinds</h4><div class="columns">
 <div class="axis" aria-hidden="true">${Array.from({ length: max + 1 }, (_, i) => `<span>${max - i}</span>`).join('')}</div>
 ${kinds
   .map(
     (
       [kind, n],
       i,
     ) => `<button data-go="resources" data-filter="${kind}" style="--height:${(n * 100) / max}%;--fill:var(--plot-${i})">
 <span>${kind}</span><b>${n}</b></button>`,
   )
   .join('')}</div></section>`;
  }
  function authorization() {
    const { policies } = tenant();
    const allow = count(policies, 3, 'Allow'),
      deny = policies.length - allow;
    const scoped = count(policies, 2, 'Tenant');
    return `<section class="posture"><h4>Authorization posture<button data-go="policies" aria-label="View all policies">${icon('right')}</button></h4>
 <div class="effects">${['Allow', 'Deny'].map((effect, i) => `<button data-go="policies" data-filter="${effect}"><span>${effect} policies</span><b>${i ? deny : allow}</b></button>`).join('')}</div>
 <div class="ratio"><i style="width:${(allow * 100) / policies.length}%"></i></div>
 <div class="scopes">${scoped} tenant bindings <span>·</span> ${policies.length - scoped} object bindings</div></section>`;
  }
  function activity() {
    return `<section class="activity"><h4>Recent audit events<button data-go="audit" aria-label="View all audit events">${icon('right')}</button></h4>
 ${tenant()
   .audit.slice(0, 3)
   .map(
     ([event, actor, outcome, time], i) => `<button data-go="audit" data-index="${i}">
 <time>${time}</time><code>${event}</code><span>${actor}</span>${badge(outcome)}</button>`,
   )
   .join('')}</section>`;
  }
  function overview() {
    return (
      summaryCards() +
      `<div class="charts">${entityMix()}${resourcesChart()}${authorization()}${activity()}</div>`
    );
  }

  function listControls() {
    const field = filters[view];
    const options =
      field === undefined
        ? ''
        : `<label class="filter"><select aria-label="Filter by ${columns[view][field].toLowerCase()}"><option value="">All ${columns[view][field].toLowerCase()}${view === 'groups' ? 'es' : 's'}</option>
 ${unique(tenant()[view], field)
   .map((value) => `<option>${value}</option>`)
   .join('')}</select>${icon('chevron')}</label>`;
    return `<div class="tools"><label>${icon('find')}<input type="search" aria-label="Search records" placeholder="Search records"></label>${options}</div>
 <div class="records"></div>`;
  }
  function details(row) {
    const data = tenant();
    const fields = columns[view].map((name, i) => [name, row[i]]);
    fields.push(['Tenant', workspace.value]);
    if (view === 'entities') {
      const groups = data.groups.filter((g) => g[2].split(', ').includes(row[0])).map((g) => g[0]);
      fields.push(['Groups', groups.join(', ') || 'None']);
    }
    if (view === 'policies') {
      fields.push([
        'Grant kind',
        data.roles.some((role) => role[0] === row[1]) ? 'Role' : 'Capability',
      ]);
    }
    if (view === 'resources' || view === 'roles' || view === 'groups') {
      const col = { resources: 2, roles: 1, groups: 0 }[view];
      fields.push(['Policy bindings', count(data.policies, col, row[0])]);
    }
    return `<dl>${fields.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
  }
  function renderTable(inspectIndex = -1) {
    const filter = $('.filter select')?.value;
    const query = $('.tools input').value.trim().toLowerCase();
    const rows = tenant()[view].filter(
      (row) =>
        (!filter || row[filters[view]] === filter) &&
        row.some((cell) => cell.toLowerCase().includes(query)),
    );
    const pages = Math.ceil(rows.length / size);
    const fields = columns[view].slice(0, 4);
    const body = rows
      .slice(page * size, (page + 1) * size)
      .map((row, i) => {
        const open = inspectIndex === i;
        const cells = fields
          .map((field, k) => {
            let cell = row[k];
            if (['Outcome', 'Effect', 'Status'].includes(field)) cell = badge(cell);
            if (field === 'Members' || field === 'Capabilities') cell = cell.split(', ').length;
            if (field === 'Event' || field === 'Time (UTC)') cell = `<code>${cell}</code>`;
            return `<td data-label="${field}">${cell}</td>`;
          })
          .join('');
        return `<tr>${cells}<td><button class="inspect" aria-controls="record-${i}" aria-expanded="${open}">${open ? 'Close' : 'Inspect'}</button></td></tr>
   <tr class="record-detail" id="record-${i}" ${open ? '' : 'hidden'}><td colspan="${fields.length + 1}">${details(row)}</td></tr>`;
      })
      .join('');
    $('.records').innerHTML =
      `<div class="record-list"><table aria-label="${mobileView.selectedOptions[0].textContent}">
 <thead><tr>${fields.map((field) => `<th scope="col">${field}</th>`).join('')}<th scope="col" aria-label="Details"></th></tr></thead><tbody>${body}</tbody></table>
 ${rows.length ? '' : '<div class="empty">No records match these filters. <button data-go="' + view + '">Clear filters</button></div>'}</div>
 <div class="pagination"><span role="status">${rows.length} ${rows.length === 1 ? 'record' : 'records'}</span>
 ${
   pages > 1
     ? `Page ${page + 1} of ${pages}
 <button data-step="-1" aria-label="Previous page" ${page === 0 ? 'disabled' : ''}>${icon('right')}</button>
 <button data-step="1" aria-label="Next page" ${page + 1 === pages ? 'disabled' : ''}>${icon('right')}</button>`
     : ''
 }</div>`;
  }
  function show(next, filter = '', inspectIndex = -1) {
    view = next;
    page = 0;
    mobileView.value = view;
    const title = mobileView.selectedOptions[0].textContent;
    views.forEach((button) => button.setAttribute('aria-pressed', button.dataset.view === view));
    screen.innerHTML =
      `<div class="screen-head"><h3 tabindex="-1">${title}</h3>
 ${view === 'dashboard' ? '' : `<button data-go="dashboard">${icon('overview')}Dashboard</button>`}</div>` +
      (view === 'dashboard' ? overview() : listControls());
    if (view !== 'dashboard') {
      if (filter) $('.filter select').value = filter;
      renderTable(inspectIndex);
    }
  }
  function navigate(next, filter, inspectIndex) {
    show(next, filter, inspectIndex);
    const target = inspectIndex >= 0 ? $('.inspect[aria-expanded=true]') : $('.screen h3');
    target.focus({ preventScroll: true });
    if (dialog.open) dialog.scrollTop = 0;
    else if (dashboard.getBoundingClientRect().top < $('header').offsetHeight)
      dashboard.scrollIntoView({ block: 'start' });
  }
  workspace.addEventListener('change', () => show(view));
  mobileView.addEventListener('change', () => navigate(mobileView.value));
  function filterRows() {
    page = 0;
    renderTable();
  }
  for (const name of ['pointerover', 'focusin', 'pointerout', 'focusout']) {
    screen.addEventListener(name, (event) => {
      const item = event.target.closest('.mix [data-filter]');
      if (!item || (event.relatedTarget instanceof Node && item.contains(event.relatedTarget))) return;
      emphasizeKind(name.endsWith('out') ? null : item.dataset.filter);
    });
  }
  screen.addEventListener('input', (event) => {
    if (event.target.matches('input')) filterRows();
  });
  screen.addEventListener('change', (event) => {
    if (event.target.matches('select')) filterRows();
  });
  dashboard.addEventListener('click', (event) => {
    const button = event.target.closest('button, .ring circle');
    if (!button) return;
    const { view: section, go, filter, index, step } = button.dataset;
    if (go || section) navigate(go || section, filter, Number(index));
    else if (step) {
      page += Number(step);
      renderTable();
      const current = `.pagination [data-step="${step}"]:enabled`;
      ($(current) || $('.pagination button:enabled')).focus({ preventScroll: true });
      if ($('.tools').getBoundingClientRect().top < $('header').offsetHeight)
        $('.screen-head').scrollIntoView({ block: 'start' });
    } else if (button.matches('.inspect')) {
      const detail = document.getElementById(button.getAttribute('aria-controls'));
      detail.hidden = !detail.hidden;
      button.textContent = detail.hidden ? 'Inspect' : 'Close';
      button.setAttribute('aria-expanded', !detail.hidden);
    }
  });
  const frame = $('.console-frame');
  expand.addEventListener('click', () => {
    if (dialog.open) {
      dialog.close();
      return;
    }
    frame.style.height = frame.offsetHeight + 'px';
    dialog.append(dashboard);
    expand.title = 'Close expanded console';
    setIcon(expand, 'close', expand.title);
    dialog.showModal();
    expand.focus();
  });
  dialog.addEventListener('close', () => {
    frame.append(dashboard);
    frame.style.height = '';
    expand.title = 'Expand console';
    setIcon(expand, 'expand', expand.title);
    expand.focus({ preventScroll: true });
  });
  show(view);
})();
