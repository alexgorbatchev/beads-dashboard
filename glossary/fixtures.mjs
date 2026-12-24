// Made-up projects and issues, served in place of the API while the glossary is photographed.
export const now = new Date("2026-03-12T15:00:00Z");

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const ago = (duration) => new Date(now.getTime() - duration).toISOString();
const ahead = (duration) => new Date(now.getTime() + duration).toISOString();

const defaults = {
  issue_type: "task",
  assignee: null,
  created_at: ago(9 * DAY),
  closed_at: null,
  labels: [],
  isReady: false,
};

const detailed = {
  ...defaults,
  id: "atlas-14",
  project: "atlas",
  title: "Keep the map position after a reload",
  description:
    "Reloading the page sends the map back to the **default view**.\n\n- store the centre and zoom level\n- restore both before the first draw",
  status: "in_progress",
  priority: 1,
  issue_type: "bug",
  assignee: "Robin",
  updated_at: ago(25 * MINUTE),
  notes: "Private windows have no stored position, so fall back to the default view.",
  due_at: ago(2 * DAY),
  defer_until: ahead(3 * DAY),
  pinned: 0,
  labels: ["map", "frontend"],
  blockedBy: [
    {
      issue_id: "atlas-14",
      depends_on_id: "atlas-11",
      type: "blocks",
      created_at: ago(4 * DAY),
      created_by: "robin",
      title: "Agree on the settings format",
      status: "blocked",
      priority: 2,
    },
  ],
  dependencies: [
    {
      issue_id: "harbor-7",
      depends_on_id: "atlas-14",
      type: "blocks",
      created_at: ago(3 * DAY),
      created_by: "robin",
      title: "Share a link to the current view",
      status: "open",
      priority: 2,
    },
  ],
  comments: [
    {
      id: 1,
      issue_id: "atlas-14",
      author: "Robin",
      text: "The zoom level survives now, the centre does not.",
      created_at: ago(20 * HOUR),
    },
    {
      id: 2,
      issue_id: "atlas-14",
      author: "Sam",
      text: "Reproduced in two browsers with an empty cache.",
      created_at: ago(5 * HOUR),
    },
  ],
  events: [
    event(1, "created", null, null, 9 * DAY),
    event(2, "label_added", null, "map", 6 * DAY),
    event(3, "assigned", null, "Robin", 4 * DAY),
    event(4, "status_change", "open", "in_progress", DAY),
  ],
};

function event(id, event_type, old_value, new_value, age) {
  return {
    id,
    issue_id: "atlas-14",
    event_type,
    actor: "robin",
    old_value,
    new_value,
    comment: null,
    created_at: ago(age),
  };
}

export const issues = [
  detailed,
  {
    ...defaults,
    id: "harbor-5",
    project: "harbor",
    title: "Show tide times beside each berth",
    description: "The berth list needs the next high and low tide so that arrivals can be planned.",
    status: "in_progress",
    priority: 2,
    issue_type: "feature",
    assignee: "Sam",
    updated_at: ago(3 * HOUR),
    labels: ["frontend"],
  },
  {
    ...defaults,
    id: "atlas-11",
    project: "atlas",
    title: "Agree on the settings format",
    description: "Pick one format for stored settings before more features depend on it.",
    status: "blocked",
    priority: 0,
    assignee: "Kim",
    updated_at: ago(6 * HOUR),
    labels: ["docs"],
  },
  {
    ...defaults,
    id: "harbor-7",
    project: "harbor",
    title: "Share a link to the current view",
    description: "Copy an address that opens the same place, zoom level and layers.",
    status: "open",
    priority: 2,
    issue_type: "feature",
    updated_at: ago(DAY),
    labels: ["map"],
  },
  {
    ...defaults,
    id: "atlas-16",
    project: "atlas",
    title: "Explain the legend colors",
    description: "Newcomers can't tell footpaths from cycle routes.",
    status: "open",
    priority: 3,
    issue_type: "chore",
    assignee: "Kim",
    updated_at: ago(2 * DAY),
    labels: ["docs"],
    isReady: true,
  },
  {
    ...defaults,
    id: "harbor-3",
    project: "harbor",
    title: "Import last year's logbook",
    description: "Old entries are only on paper. Scan them once the new form is stable.",
    status: "closed",
    priority: 4,
    assignee: "Sam",
    updated_at: ago(4 * DAY),
    closed_at: ago(4 * DAY),
  },
];

const openIn = (project) => issues.filter((issue) => issue.project === project && issue.status !== "closed").length;
const count = (status) => issues.filter((issue) => issue.status === status).length;

export const projects = ["atlas", "harbor"].map((name) => ({
  name,
  path: `/projects/${name}`,
  issueCount: openIn(name),
}));

const stats = {
  total: issues.length,
  open: count("open"),
  in_progress: count("in_progress"),
  closed: count("closed"),
  blocked: count("blocked"),
  ready: issues.filter(({ isReady }) => isReady).length,
  overdue: 1,
  byProject: Object.fromEntries(
    projects.map(({ name, issueCount }) => {
      const own = issues.filter(({ project }) => project === name);
      return [name, { total: own.length, open: issueCount, ready: own.filter(({ isReady }) => isReady).length }];
    }),
  ),
};

const settings = {
  exists: true,
  projects: [
    ...projects.map(({ name, path, issueCount }) => ({
      path: `../${name}`,
      resolvedPath: path,
      name,
      issueCount,
      isValid: true,
      error: null,
    })),
    {
      path: "../old-lighthouse",
      resolvedPath: "/projects/old-lighthouse",
      name: null,
      issueCount: 0,
      isValid: false,
      error: "No Beads project found by bd at the configured path.",
    },
  ],
};

const diff = {
  kind: "found",
  branchName: "fix/atlas-14-map-position",
  baseBranch: "main",
  worktreePath: "/projects/worktrees/atlas-14",
  status: " M src/map.ts",
  branchDiff: `diff --git a/src/map.ts b/src/map.ts
@@ -8,3 +8,4 @@ export function openMap() {
   const map = createMap();
-  map.show(defaultView);
+  const saved = readView();
+  map.show(saved ?? defaultView);
   return map;`,
  worktreeDiff: "",
};

/** The answer to a request to the API, or undefined for one that the glossary doesn't use. */
export function answer(method, { pathname, searchParams }) {
  if (method !== "GET") return undefined;
  if (pathname === "/api/projects") return { ok: true, projects };
  if (pathname === "/api/stats") return { ok: true, stats };
  if (pathname === "/api/settings/projects") return { ok: true, settings };
  if (pathname === "/api/issues") {
    const project = searchParams.get("project");
    return { ok: true, issues: issues.filter((issue) => project === "__ALL__" || issue.project === project) };
  }
  const [, id, part] = pathname.match(/^\/api\/projects\/[^/]+\/issues\/([^/]+)(\/diff)?$/) ?? [];
  if (part) return { ok: true, diff };
  const issue = issues.find((candidate) => candidate.id === id);
  return issue && { ok: true, issue };
}
