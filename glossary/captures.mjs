// How to photograph each entry of site/entries.js. `node refresh.mjs --help` lists the commands.
import { answer, now } from "./fixtures.mjs";

const PORT = 41873;

const list = "src/components/IssueList.tsx";
const row = "src/components/IssueRow.tsx";
const detail = "src/components/IssueDetail.tsx";
const sidebar = "src/components/ProjectSidebar.tsx";
const primitives = "src/components/ui/AppPrimitives.tsx";
const creation = "src/components/CreateIssueDialog.tsx";
const management = "src/components/ProjectSettingsDialog.tsx";
const sheet = "src/components/ui/Sheet.tsx";

const panel = '[data-slot="sheet-content"]';
const dialog = '[data-slot="dialog-content"]';
const openMenu = '[data-slot="dropdown-menu-content"]';
const header = '[data-testid="IssueList"] header';
const issueRow = (id) => `[data-testid="IssueRow"]:has-text("${id}")`;
const card = (id) => `[data-testid="AppPrimitivesKanbanIssueCard"]:has-text("${id}")`;
const column = (label) => `[data-testid="AppPrimitivesKanbanColumn"]:has-text("${label}")`;
const section = (heading) => `${panel} section:has([data-testid="AppPrimitivesSectionHeading"]:has-text("${heading}"))`;

const loaded = (page) => page.locator(issueRow("atlas-14")).waitFor();

/** Wait for opening menus, dialogs and panels, whose place would otherwise depend on the machine's speed. */
const rest = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    const passing = document.getAnimations().filter(({ effect }) => effect.getComputedTiming().iterations !== Infinity);
    await Promise.allSettled(passing.map(({ finished }) => finished));
  });

/** Open the panel of the issue that has every section. */
async function openIssue(page) {
  await loaded(page);
  await page.locator(issueRow("atlas-14")).click();
  await page.locator(panel).waitFor();
  // A click or a focused field scrolls a panel that is still sliding in by a varying distance.
  await rest(page);
}

async function openBoard(page) {
  await loaded(page);
  await page.getByTitle("Kanban view").click();
  await page.locator(card("atlas-14")).waitFor();
}

async function openProjects(page) {
  await loaded(page);
  await page.getByLabel("Manage projects").click();
  await page.locator(dialog).getByText("atlas ·").waitFor();
}

async function openForm(page) {
  await loaded(page);
  await page.getByRole("button", { name: "New Issue" }).click();
  await page.locator(dialog).waitFor();
}

/** Never answer, so that the interface stays in its loading state. */
const withhold = (page, path) =>
  page.route(
    (url) => url.pathname === path,
    () => {},
  );

/** Have every still and screen, which take no `seconds`, start from an interface at rest. */
// Now and then Chromium smooths the edges of a few letters differently, which nobody can see. That
// touches up to 0.05% of a picture.

const atRest = (captures) =>
  Object.fromEntries(
    Object.entries(captures).map(([name, capture]) => {
      if (capture.seconds) return [name, capture];
      const prepare = async (page) => {
        await capture.prepare(page);
        await rest(page);
      };
      return [name, { tolerance: 0.001, ...capture, prepare }];
    }),
  );

/** Keep hover fades and the passing scrollbar, which depend on the machine's speed, out of a clip. */
const steady = (page) =>
  page.addStyleTag({
    content: `* { transition: none !important } [data-slot="scroll-area-scrollbar"] { visibility: hidden }`,
  });

/** Show every animation of the page at one moment. */
const showAnimationsAt = (page, milliseconds) =>
  page.evaluate((time) => {
    for (const animation of document.getAnimations()) {
      animation.pause();
      animation.currentTime = time;
    }
  }, milliseconds);

export default {
  url: `http://127.0.0.1:${PORT}`,
  // The port is the glossary's own, so that a dashboard with real projects is never photographed.
  serve: ["bun", "x", "vite", "--host", "127.0.0.1", "--port", String(PORT), "--strictPort"],
  root: new URL("..", import.meta.url),
  scale: 2,
  // Draw every glyph the same way in each run: whole tiles on one thread, for any screen.
  launch: {
    args: ["--disable-partial-raster", "--num-raster-threads=1", "--disable-lcd-text", "--disable-skia-runtime-opts"],
  },

  async setup(page) {
    await page.clock.setFixedTime(now);
    await page.route(
      (url) => url.pathname.startsWith("/api/"),
      (route) => {
        const json = answer(route.request().method(), new URL(route.request().url()));
        return json ? route.fulfill({ json }) : route.fulfill({ status: 500, json: { ok: false, error: "No sample" } });
      },
    );
  },

  shared: ["src/index.css", "src/components/ui/buttonVariants.ts"],

  screens: atRest({
    "All issues": {
      prepare: loaded,
      parts: ["S01", "S02", "S07", "L01", "L02", "L03", "L05", "L07", "L08", "L11", "L12"],
    },
    "Kanban board": { viewport: { width: 1800, height: 800 }, prepare: openBoard, parts: ["K02", "K03", "K05"] },
    "Issue panel": {
      viewport: { width: 1280, height: 1500 },
      prepare: openIssue,
      parts: ["D01", "D02", "D05", "D07", "D09", "D10", "D11", "D12", "D13", "D14", "D15"],
    },
    "New Issue": { prepare: openForm, parts: ["W01"] },
    "Manage Projects": { prepare: openProjects, parts: ["W03", "W04"] },
  }),

  captures: atRest({
    S01: {
      source: `${sidebar}#<SidebarShell`,
      spotlight: true,
      viewport: { width: 1000, height: 600 },
      target: '[data-testid="ProjectSidebar"]',
      padding: 0,
      prepare: loaded,
    },
    S02: {
      source: `${sidebar}#<Stack variant="sidebarTopNav">`,
      target: 'button:has-text("All Projects")',
      spotlight: true,
      prepare: loaded,
    },
    S03: {
      source: `${sidebar}#{projects.map((project) => (`,
      target: '[data-testid="ProjectSidebar"] button:has-text("harbor")',
      spotlight: true,
      prepare: async (page) => {
        await loaded(page);
        await page.locator('[data-testid="ProjectSidebar"] button:has-text("harbor")').click();
        await page.getByRole("heading", { name: "harbor" }).waitFor();
      },
    },
    S04: {
      source: "src/components/StatsWidget.tsx",
      spotlight: true,
      target: '[data-testid="StatsWidget"]',
      prepare: async (page) => {
        await loaded(page);
        await page.getByRole("button", { name: "Statistics" }).click();
      },
    },
    S05: {
      source: [
        `${sidebar}#<SidebarResizeHandle`,
        `${sidebar}#function clampSidebarWidth`,
        `${primitives}#function AppPrimitivesSidebarResizeHandle(`,
      ],
      viewport: { width: 800, height: 480 },
      target: '[data-testid="App"]',
      seconds: 3,
      poster: 0.5,
      prepare: async (page) => {
        await loaded(page);
        await steady(page);
        await page.mouse.move(252, 240);
        await page.mouse.down();
      },
      frame: async (page, t) => {
        const width = Math.round(256 + 110 * Math.sin(Math.PI * t) ** 2);
        await page.mouse.move(width, 240);
        await page.locator(`[role="separator"][aria-valuenow="${width}"]`).waitFor();
        // Move again once the edge is there: whether the pointer is over it decides its color.
        await page.mouse.move(width, 241);
        await showAnimationsAt(page, 0);
      },
    },
    S06: {
      source: "src/components/ThemeToggle.tsx",
      spotlight: true,
      target: openMenu,
      prepare: async (page) => {
        await loaded(page);
        await page.getByTitle("Toggle theme").click();
      },
    },
    S07: {
      source: `${sidebar}#<Stack variant="sidebarActions">`,
      target: 'button[aria-label="Refresh projects"]',
      spotlight: true,
      seconds: 2,
      poster: 0.1,
      prepare: async (page) => {
        await loaded(page);
        await withhold(page, "/api/projects");
        await page.getByLabel("Refresh projects").click();
        await page.mouse.move(700, 700);
        await page.locator('button[aria-label="Refresh projects"] .animate-spin').waitFor();
        await page.waitForTimeout(500);
      },
      frame: (page, t) => showAnimationsAt(page, t * 2000),
    },

    L01: {
      source: `${list}#<Stack as="header"`,
      spotlight: true,
      viewport: { width: 1060, height: 640 },
      target: header,
      prepare: loaded,
    },
    L02: {
      source: [`${list}#<SearchInput`, `${primitives}#function AppPrimitivesSearchInput(`],
      target: '[data-testid="AppPrimitivesSearchInput"]',
      spotlight: true,
      prepare: loaded,
    },
    L03: {
      source: [
        `${list}#<Stack variant="statusTabs">`,
        `${list}#const STATUS_FILTERS`,
        `${primitives}#function AppPrimitivesStatusCount(`,
        `${primitives}#function statusCountToneClass(`,
      ],
      viewport: { width: 1000, height: 640 },
      target: `${header} > div:nth-child(2)`,
      spotlight: true,
      prepare: loaded,
    },
    L04: {
      source: [`${list}#<DropdownMenu>`, `${list}#const STATUS_DROPDOWN_FILTERS`],
      spotlight: true,
      target: openMenu,
      prepare: async (page) => {
        await loaded(page);
        await page.locator('[data-slot="dropdown-menu-trigger"]:has-text("All")').click();
      },
    },
    L05: {
      source: `${list}#<Stack variant="viewToggle">`,
      target: 'div:has(> button[title="Compact view"])',
      spotlight: true,
      prepare: loaded,
    },
    L06: {
      source: `${list}#{/* Label Filters */}`,
      viewport: { width: 1000, height: 640 },
      target: `${header} > div:nth-child(3)`,
      spotlight: true,
      prepare: async (page) => {
        await loaded(page);
        await page.locator(`${header} [data-slot="badge"]:has-text("frontend")`).click();
        await page.mouse.move(700, 600);
      },
    },
    L07: {
      source: `${list}#function IssueSection(`,
      viewport: { width: 1000, height: 700 },
      target: `[data-testid="AppPrimitivesPanel"]:has-text("Blocked")`,
      spotlight: true,
      prepare: loaded,
    },
    L08: {
      source: `${row}#size="comfortable"`,
      viewport: { width: 1000, height: 700 },
      target: issueRow("atlas-14"),
      spotlight: true,
      prepare: loaded,
    },
    L09: {
      source: `${row}#if (viewMode === "compact")`,
      viewport: { width: 1000, height: 700 },
      target: issueRow("harbor-5"),
      spotlight: true,
      prepare: async (page) => {
        await loaded(page);
        await page.getByTitle("Compact view").click();
      },
    },
    L10: {
      source: [`${row}#size="comfortable"`, 'src/App.tsx#if (e.key === "j"', 'src/App.tsx#if (e.key === "k"'],
      spotlight: true,
      viewport: { width: 1000, height: 700 },
      target: issueRow("harbor-5"),
      prepare: async (page) => {
        await loaded(page);
        await page.keyboard.press("j");
        await page.keyboard.press("j");
      },
    },
    L11: {
      source: [`${primitives}#function AppPrimitivesPriorityBar(`, `${primitives}#function priorityBarToneClass(`],
      target: `${issueRow("atlas-11")} [data-testid="AppPrimitivesPriorityBar"]`,
      spotlight: true,
      prepare: loaded,
    },
    L12: {
      source: [`${row}#const STATUS_BADGE_STATES`, "src/components/ui/badgeVariants.ts"],
      target: `${issueRow("atlas-11")} [data-slot="badge"]`,
      spotlight: true,
      prepare: loaded,
    },
    L13: {
      source: `${list}#<Stack variant="emptyState">`,
      spotlight: true,
      target: 'div:has(> div:text-is("No issues found"))',
      prepare: async (page) => {
        await loaded(page);
        await page.getByPlaceholder("Search issues...").fill("volcano");
      },
    },
    L14: {
      source: `${list}#<Stack variant="loadingState">`,
      spotlight: true,
      target: 'div:has(> span:text-is("Loading issues..."))',
      prepare: async (page) => {
        await withhold(page, "/api/issues");
        await page.reload();
        await page.getByText("Statistics").waitFor();
      },
    },
    L15: {
      source: [
        `${row}#const STATUS_ICONS`,
        `${primitives}#in_progress: "text-[var(--color-status-progress)] animate-pulse"`,
      ],
      target: `${issueRow("atlas-14")} svg >> nth=0`,
      spotlight: true,
      seconds: 2,
      poster: 0,
      prepare: loaded,
      frame: (page, t) => showAnimationsAt(page, t * 2000),
    },

    K01: {
      source: [`${list}#<Stack variant="kanbanBoard">`, `${list}#const KANBAN_COLUMNS`],
      viewport: { width: 1000, height: 600 },
      target: '[data-testid="App"]',
      prepare: openBoard,
    },
    K02: {
      source: [`${list}#<KanbanColumnPanel`, `${primitives}#function AppPrimitivesKanbanColumn(`],
      spotlight: true,
      viewport: { width: 1280, height: 520 },
      target: column("In Progress"),
      prepare: openBoard,
    },
    K03: {
      source: [`${list}#<KanbanIssueCard`, `${primitives}#function AppPrimitivesKanbanIssueCard(`],
      target: card("harbor-5"),
      spotlight: true,
      prepare: openBoard,
    },
    K04: {
      source: [`${list}#{columnIssues.length === 0 && (`, `${primitives}#function AppPrimitivesKanbanColumn(`],
      spotlight: true,
      viewport: { width: 1600, height: 440 },
      target: column("Deferred"),
      prepare: async (page) => {
        await openBoard(page);
        await page.locator(card("atlas-11")).dispatchEvent("dragstart");
        await page.locator(column("Deferred")).dispatchEvent("dragover");
        await page.getByText("Drop here").waitFor();
      },
    },
    K05: {
      source: `${list}#{columnIssues.length === 0 && (`,
      spotlight: true,
      viewport: { width: 1600, height: 440 },
      target: column("Deferred"),
      prepare: openBoard,
    },

    D01: {
      source: [`${detail}#<SheetContent size="detail"`, `${sheet}#const sheetDetailStyle`],
      viewport: { width: 1000, height: 600 },
      target: panel,
      padding: 0,
      prepare: openIssue,
    },
    D02: {
      source: `${detail}#<SheetHeader variant="detail">`,
      spotlight: true,
      target: `${panel} [data-slot="sheet-header"]`,
      prepare: async (page) => {
        await openIssue(page);
        await page.locator('[data-slot="sheet-title"]').click();
      },
    },
    D03: {
      source: [`${detail}#const STATUS_CONFIG`, `${detail}#{(Object.entries(STATUS_CONFIG)`],
      spotlight: true,
      target: openMenu,
      prepare: async (page) => {
        await openIssue(page);
        await page.locator(`${panel} [data-slot="dropdown-menu-trigger"]:has-text("In Progress")`).click();
      },
    },
    D04: {
      source: [`${detail}#const PRIORITY_CONFIG`, `${detail}#{(Object.entries(PRIORITY_CONFIG)`],
      spotlight: true,
      target: openMenu,
      prepare: async (page) => {
        await openIssue(page);
        await page.locator(`${panel} [data-slot="dropdown-menu-trigger"]:has-text("High")`).click();
      },
    },
    D05: { source: `${detail}#{/* Pin */}`, target: 'button[title="Pin issue"]', spotlight: true, prepare: openIssue },
    D06: {
      source: `${detail}#{isDeleteConfirmationOpen && (`,
      spotlight: true,
      target: '[role="alert"]:has-text("Delete this issue?")',
      prepare: async (page) => {
        await openIssue(page);
        await page.locator(`${panel} button:has-text("Delete")`).click();
      },
    },
    D07: {
      source: [`${detail}#{/* Description */}`, "src/components/MarkdownContent.tsx"],
      spotlight: true,
      target: section("Description"),
      prepare: openIssue,
    },
    D08: {
      source: `${detail}#{editingField === "description" ? (`,
      spotlight: true,
      target: section("Description"),
      prepare: async (page) => {
        await openIssue(page);
        await page.getByLabel("Edit description").click();
      },
    },
    D09: { source: `${detail}#{/* Labels */}`, target: section("Labels"), spotlight: true, prepare: openIssue },
    D10: {
      source: [`${detail}#{/* Due Date / Defer Until */}`, `${detail}#function formatRelativeDate(`],
      target: section("Schedule"),
      spotlight: true,
      prepare: openIssue,
    },
    D11: {
      source: "src/components/IssueGitDiffPanel.tsx",
      spotlight: true,
      target: '[data-testid="IssueGitDiffPanel"]',
      prepare: async (page) => {
        await openIssue(page);
        await page.getByRole("button", { name: "Load diff" }).click();
        await page.getByText("Committed branch diff").waitFor();
      },
    },
    D12: {
      source: `${detail}#{/* Dependencies */}`,
      spotlight: true,
      target: section("Dependencies"),
      prepare: async (page) => {
        await openIssue(page);
        await page.locator(section("Activity")).scrollIntoViewIfNeeded();
      },
    },
    D13: {
      source: [`${detail}#{/* Events Timeline */}`, `${detail}#function formatEventDescription(`],
      spotlight: true,
      target: section("Activity"),
      prepare: openIssue,
    },
    D14: { source: `${detail}#{/* Comments */}`, spotlight: true, target: section("Comments"), prepare: openIssue },
    D15: {
      source: `${detail}#<Stack as="section" variant="spaciousSection">`,
      spotlight: true,
      target: section("Details"),
      prepare: openIssue,
    },
    D16: {
      source: [`${sheet}#const sheetContentVariants`, `${sheet}#function SheetOverlay(`],
      viewport: { width: 1000, height: 600 },
      target: '[data-testid="App"]',
      seconds: 2,
      poster: 0.3,
      prepare: async (page) => {
        await loaded(page);
        await steady(page);
        await page.addStyleTag({ content: '[data-slot^="sheet-"] { animation-play-state: paused !important; }' });
        await page.locator(issueRow("atlas-14")).click();
        await page.locator(panel).waitFor();
      },
      // Half a second of movement, shown at half speed between two moments of rest.
      frame: (page, t) => showAnimationsAt(page, Math.min(Math.max((t - 0.15) * 1000, 0), 499)),
    },

    W01: {
      source: creation,
      target: dialog,
      prepare: openForm,
    },
    W02: {
      source: `${creation}#{error && <Panel`,
      target: `${dialog} [data-testid="AppPrimitivesPanel"]`,
      spotlight: true,
      prepare: async (page) => {
        await openForm(page);
        await page.getByRole("button", { name: "Create Issue" }).click();
      },
    },
    W03: { source: `${management}#export function ProjectSettingsDialog(`, target: dialog, prepare: openProjects },
    W04: {
      source: `${management}#function ProjectSettingRow(`,
      target: `${dialog} [data-testid="AppPrimitivesPanel"]:has(button[aria-label="Save ../old-lighthouse"])`,
      spotlight: true,
      prepare: openProjects,
    },
  }),
};
