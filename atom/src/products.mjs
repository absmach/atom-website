// Standalone product pages. Each example includes a label, language, code and usage note.
export const products = {
  database: {
    name: 'Database',
    short: 'PostgreSQL and SQLite',
    title: 'Data that belongs to a tenant.',
    lead: 'Store app records as resources with a type, owner, and JSON attributes. Use PostgreSQL for shared deployments or SQLite for one process on local disk.',
    heading: 'From a record to a collection',
    steps: [
      [
        'Define the resource',
        'Give a record a kind such as project or invoice. Set its tenant and owner, then add the attributes your application needs.',
      ],
      [
        'Control visibility',
        'Assign access to one record, a group, or every resource of the same kind. Atom checks permissions when listing and reading records.',
      ],
      [
        'Query the collection',
        'Filter by tenant, kind, or attributes through GraphQL. Select the fields you need and use the revision to track changes.',
      ],
    ],
    samples: [
      [
        'Create',
        'GraphQL',
        `mutation NewProject($tenant: ID!) {
  createResource(input: {
    kind: "project"
    name: "Field notes"
    tenantId: $tenant
    attributes: { stage: "draft" }
  }) {
    id
    revision
  }
}`,
        'Supply the tenant ID and use a token with permission to create resources.',
      ],
      [
        'Query',
        'GraphQL',
        `query Projects($tenant: ID!) {
  resources(
    tenantId: $tenant
    kind: "project"
    limit: 20
  ) {
    total
    items { id name attributes revision }
  }
}`,
        'The list is scoped to the tenant and the records the caller can see.',
      ],
    ],
    guides: [
      ['Single-process SQLite', 'operations/sqlite'],
      ['Stateless PostgreSQL', 'operations/stateless'],
      ['Resource access', 'queries/resource-access'],
    ],
  },
  auth: {
    name: 'Authentication',
    short: 'Users, sessions and keys',
    title: 'One identity model for every client.',
    lead: 'Sign people in with passwords or OAuth. Give services scoped tokens and devices certificates. Manage them together across tenants.',
    heading: 'From sign-in to a live access check',
    steps: [
      [
        'Choose a credential',
        'Attach credentials to people, devices, services, workloads, and applications. Rotate a key without replacing the identity that owns it.',
      ],
      [
        'Start a session',
        'Use the returned token to identify the caller. Revoke a session or invalidate a credential from the admin console.',
      ],
      [
        'Check the action',
        'Ask whether the caller can perform an action on a resource. Atom uses current roles, policies, and attributes for each decision.',
      ],
    ],
    samples: [
      [
        'Sign in',
        'GraphQL',
        `mutation SignIn(
  $identifier: String!
  $secret: String!
) {
  login(input: {
    kind: "password"
    identifier: $identifier
    secret: $secret
  }) {
    entityId sessionId token expiresAt
  }
}`,
        'Pass credentials as variables to your Atom GraphQL endpoint.',
      ],
      [
        'Session',
        'GraphQL',
        `query Session($id: ID!) {
  session(id: $id) {
    id
    entityId
    expiresAt
    revokedAt
  }
}`,
        'Use the session ID returned by login and authenticate the request with the bearer token.',
      ],
    ],
    guides: [
      ['Credential types', 'authentication/credentials'],
      ['JWT sessions', 'authentication/jwt'],
      ['Scoped tokens', 'reference/access-tokens'],
    ],
  },
  storage: {
    name: 'File storage',
    short: 'Private files and signed URLs',
    title: 'Put files under the same rules as data.',
    lead: 'Keep file metadata and access policies in Atom. Store the bytes on local disk, S3-compatible storage, Google Cloud Storage, or Azure Blob Storage.',
    heading: 'A private document workflow',
    steps: [
      [
        'Connect a store',
        'Set ATOM_STORAGE_BACKEND and the provider settings. The file routes stay off until you configure a store.',
      ],
      [
        'Upload a file',
        'Stream the bytes through REST. Atom stores a file resource with an owner, tenant, size, content type, and SHA-256 digest.',
      ],
      [
        'Share on your terms',
        'Use an authenticated download for members or issue a time-limited link for a recipient. Public access is a per-file choice.',
      ],
    ],
    samples: [
      [
        'Upload',
        'Shell',
        `curl -X POST "$ATOM/files?name=plan.pdf" \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/pdf" \\
  --data-binary @plan.pdf`,
        'Set ATOM to your server URL and TOKEN to a token with write access in the tenant.',
      ],
      [
        'Signed link',
        'Shell',
        `curl -X POST "$ATOM/files/$ID/signed-url" \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"expires_in": 600}'`,
        'Use the file ID and a token with read or manage access. This example requests a ten-minute link.',
      ],
    ],
    guides: [
      ['Configure file storage', 'operations/file-storage'],
      ['Resource access', 'queries/resource-access'],
      ['Deployment', 'operations/stateless'],
    ],
  },
  apis: {
    name: 'APIs',
    short: 'GraphQL, REST and gRPC',
    title: 'Design the API your app needs.',
    lead: 'Use GraphQL to manage application data, expose selected operations as REST endpoints, and call gRPC for runtime access checks.',
    heading: 'Turn a query into an endpoint',
    steps: [
      [
        'Choose an operation',
        'Test a query in the GraphQL playground. The API Builder uses the same schema as the admin console.',
      ],
      [
        'Map the request',
        'Create a draft route under /api/custom/. Map query parameters or body fields into variables, then select the fields to return.',
      ],
      [
        'Choose who executes',
        'Run with the caller’s permissions or an explicit service identity. Callers still need permission to invoke the endpoint. Activate the route when ready.',
      ],
    ],
    samples: [
      [
        'Operation',
        'GraphQL',
        `query Project($id: ID!) {
  resource(id: $id) {
    name
    revision
  }
}`,
        'Start with the ID of an existing project resource that the caller can read.',
      ],
      [
        'HTTP request',
        'Shell',
        `curl "$ATOM/api/custom/project?id=$ID" \\
  -H "Authorization: Bearer $TOKEN"`,
        'After activating the example GET route in API Builder, set ATOM to the server URL, ID to a project ID and TOKEN to the caller’s token.',
      ],
    ],
    guides: [
      ['API Builder', 'endpoints'],
      ['GraphQL operations', 'queries'],
      ['Architecture', 'architecture'],
    ],
  },
  agents: {
    name: 'AI agents',
    short: 'Scoped tools over MCP',
    title: 'Give agents a narrower scope.',
    lead: 'Connect an MCP client to Atom. Let an agent check a permission or inspect audit events inside a tenant with a dedicated access token.',
    heading: 'Bound each agent’s access',
    steps: [
      [
        'Choose a tenant',
        'Represent an agent as a service, workload, or application. Limit its task to the workspace and actions it needs.',
      ],
      [
        'Issue a scoped token',
        'A token can only narrow its owner’s current grants. For investigation, start with read and authz.check in the selected tenant.',
      ],
      [
        'Inspect a decision',
        'Ask whether a device can publish to a channel. Each MCP tool calls GraphQL with the token’s permissions, so the same access rules apply.',
      ],
    ],
    samples: [
      [
        'Claude Code',
        'Shell',
        `claude mcp add --transport http atom \\
  http://localhost:8080/mcp \\
  --header "Authorization: Bearer $ATOM_TOKEN"`,
        'For local development, set ATOM_TOKEN to a scoped token and start Atom first.',
      ],
      [
        'MCP config',
        'JSON',
        `{
  "mcpServers": {
    "atom": {
      "type": "http",
      "url": "http://localhost:8080/mcp",
      "headers": {
        "Authorization": "Bearer \${ATOM_TOKEN}"
      }
    }
  }
}`,
        'Use this in a Claude Code .mcp.json file. The client reads ATOM_TOKEN from your environment.',
      ],
    ],
    guides: [
      ['MCP client setup', 'operations/mcp'],
      ['Scoped tokens', 'reference/access-tokens'],
      ['Explain an access decision', 'queries/authz-explain'],
    ],
  },
  pki: {
    name: 'Certificates',
    short: 'Managed PKI and mTLS',
    title: 'Give each machine its own identity.',
    lead: 'Issue, renew, and revoke client certificates for devices and services. Resolve a certificate to an Atom identity before checking access.',
    heading: 'Manage the certificate lifecycle',
    steps: [
      [
        'Set up an authority',
        'Configure a trusted root and register an issuing authority. Choose the certificate profile and tenant for the devices you manage.',
      ],
      [
        'Enroll a client',
        'Sign a certificate request or use EST enrollment. A runtime service can resolve the client certificate through Atom’s gRPC API.',
      ],
      [
        'Review and rotate',
        'Use renewal dates to plan rotation. Revoke retired credentials and publish revocation information through CRLs and OCSP.',
      ],
    ],
    samples: [
      [
        'Inventory',
        'GraphQL',
        `query Inventory($tenant: ID!) {
  certificates(tenantId: $tenant, limit: 20) {
    items {
      entityId
      status
      renewalDueAt
      expiresAt
    }
  }
}`,
        'Query certificates in a tenant using a token with permission to view them.',
      ],
      [
        'By device',
        'GraphQL',
        `query DeviceCertificates($device: ID!) {
  certificates(entityId: $device) {
    items {
      serialNumber
      fingerprintSha256
      status
    }
  }
}`,
        'Supply a device entity ID to inspect the credentials associated with that device.',
      ],
    ],
    guides: [
      ['Client certificates', 'authentication/certificates'],
      ['Certificate lifecycle', 'reference/certificate-lifecycle'],
      ['Enrollment protocols', 'architecture/enrollment-protocols'],
    ],
  },
};
