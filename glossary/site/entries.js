// Codes are permanent. Requests, links and media files all refer to them.
export const title = "Beads Dashboard Glossary";
export const intro =
  "Use a name or code to ask for changes, like “Make S01 narrower.” Each example lists what you can adjust.";
export const app = { name: "Beads Dashboard", href: "https://github.com/alexgorbatchev/beads-dashboard" };

// The part of the interface each example shows, in CSS pixels.
export const size = { width: 480, height: 288 };

// The first letter of each code selects its group.
export const groups = {
  S: "Sidebar",
  L: "Issue list",
  K: "Kanban board",
  D: "Issue panel",
  W: "Dialogs",
};

// Codes of removed entries. Never give one to something else.
export const retired = [];

export const entries = [
  {
    code: "S01",
    name: "Sidebar",
    description:
      "The column on the left with the projects, statistics and general controls. It stays in place while the issues change.",
    adjustments: [
      ["Width", "A fixed starting width now, forgotten on reload; it could remember where the edge was left."],
      ["Statistics", "At the bottom, away from the projects; they could move above the list."],
    ],
    keywords: "left panel navigation project list menu",
  },
  {
    code: "S02",
    name: "All Projects",
    description:
      "The first choice in the sidebar, highlighted while the list shows the issues of every project. The number below it counts the issues that aren't closed.",
    adjustments: [
      ["Count", "Leaves out closed issues; it could count only those that are ready to start."],
      ["Presence", "Always shown; it could disappear when there is just one project."],
    ],
    keywords: "home everything total open",
  },
  {
    code: "S03",
    name: "Project entry",
    description:
      "One project in the sidebar, with its count of open issues both below the name and in a box on the right. It is highlighted while the list shows only that project.",
    adjustments: [
      ["Counts", "The same number appears twice; one of them could go."],
      ["Order", "As the server lists them; projects with recent changes could come first."],
    ],
    keywords: "repository folder item selected badge number",
  },
  {
    code: "S04",
    name: "Statistics",
    description:
      "A summary of all projects that unfolds at the bottom of the sidebar. It starts folded to a single line.",
    adjustments: [
      ["Starting state", "Folded every time the dashboard opens; it could stay as it was left."],
      ["Contents", "Covers all projects; it could follow the chosen one."],
    ],
    keywords: "stats widget numbers summary overdue ready by status by project active",
  },
  {
    code: "S05",
    name: "Sidebar edge",
    description:
      "The strip along the right side of the sidebar. Dragging it, or using the arrow keys while it has focus, changes the width of the sidebar.",
    adjustments: [
      ["Reach", "Stops at a narrowest and a widest size; it could also fold the sidebar away."],
      ["Visibility", "The grip shows only under the pointer or with focus; it could always show."],
    ],
    keywords: "resize handle drag splitter divider width",
    clip: true,
  },
  {
    code: "S06",
    name: "Theme menu",
    description:
      "The menu behind the sun or moon at the top of the sidebar. It switches between light, dark and the system's setting.",
    adjustments: [["Steps", "A menu with three choices; the button could switch between light and dark directly."]],
    keywords: "dark mode light mode appearance color scheme",
  },
  {
    code: "S07",
    name: "Refresh spinner",
    description:
      "The arrows at the top of the sidebar, turning while the list of projects loads. A click on them loads the projects again.",
    adjustments: [
      ["Scope", "Reloads only the projects; it could reload the issues and statistics as well."],
      ["Place", "Turns in the button itself; the list of projects could show the wait instead."],
    ],
    keywords: "reload loading sync spinning icon",
    clip: true,
  },
  {
    code: "L01",
    name: "List header",
    description:
      "The area above the issues, with the project's name, the controls and the filters. It stays in place while the list scrolls.",
    adjustments: [
      ["Filters", "Tabs and labels each take a line of their own; they could share one."],
      ["Scrolling", "Stays in place; it could shrink to one line once the list scrolls."],
    ],
    keywords: "toolbar top bar title actions",
  },
  {
    code: "L02",
    name: "Search box",
    description:
      "Narrows the list to issues whose title, ID or description contains the text. The slash on the right is its keyboard shortcut.",
    adjustments: [
      ["Reach", "Looks at titles, IDs and descriptions; it could include labels and comments."],
      ["Width", "The same at all times; it could grow while someone types."],
    ],
    keywords: "find filter query slash input",
  },
  {
    code: "L03",
    name: "Status tabs",
    description:
      "The row of statuses below the list header's controls. Each tab shows how many issues it holds, and the current one is underlined.",
    adjustments: [
      ["Selection", "Leaves out Deferred; it could get a tab like the other statuses."],
      ["Empty statuses", "Shown with a zero; they could be hidden or faded."],
    ],
    keywords: "filter bar ready blocked overdue open closed",
  },
  {
    code: "L04",
    name: "Filter menu",
    description: "A shorter list of statuses behind the funnel button. It sets the same filter as the status tabs.",
    adjustments: [
      ["Choices", "Offers four of the statuses that already have tabs; it could go, or hold those that have none."],
    ],
    keywords: "dropdown funnel status popup",
  },
  {
    code: "L05",
    name: "View switcher",
    description:
      "Three joined buttons that show the issues as compact rows, comfortable rows or a Kanban board. The current view is highlighted.",
    adjustments: [
      ["Default", "Opens with comfortable rows every time; it could remember the last view."],
      ["Labels", "Icons only; it could name the views."],
    ],
    keywords: "toggle layout compact comfortable kanban segmented control",
  },
  {
    code: "L06",
    name: "Label filters",
    description:
      "The labels in use, below the status tabs. Chosen labels are filled, and an issue must have all of them to stay in the list. Clear drops the choice.",
    adjustments: [
      ["Matching", "An issue needs all chosen labels; one of them could be enough."],
      ["Amount", "Every label is shown and long sets wrap; only the most used could show."],
    ],
    keywords: "tags chips clear active",
  },
  {
    code: "L07",
    name: "Status heading",
    description:
      "A line that starts each status in the list and counts its issues. It appears while the filter is set to All.",
    adjustments: [
      ["Scrolling", "Moves away with its issues; it could stay at the top until the next status."],
      ["Folding", "Always open; a click could fold the group."],
    ],
    keywords: "section header group divider in progress blocked open",
  },
  {
    code: "L08",
    name: "Comfortable row",
    description:
      "An issue in the roomier of the two list views. It adds the status, type and start of the description.",
    adjustments: [
      ["Description", "Cut to a line or two; it could show in full or not at all."],
      ["Labels", "Not shown; the issue's labels could join the badges."],
    ],
    keywords: "list item card expanded detailed issue",
  },
  {
    code: "L09",
    name: "Compact row",
    description: "An issue on a single line, for seeing many at once.",
    adjustments: [
      ["Status", "An icon only; it could get its name as in comfortable rows."],
      ["Age", "Time since the last change; it could be the due date instead."],
    ],
    keywords: "dense list item one line table issue",
  },
  {
    code: "L10",
    name: "Focused row",
    description:
      "The issue that the keyboard is on. J and K or the arrow keys move the focus, and Enter opens the issue.",
    adjustments: [
      ["Starting point", "Nothing has focus until a key is pressed; the first issue could have it."],
      ["Marker", "A tint and a thin line at the side; it could be a full outline."],
    ],
    keywords: "keyboard navigation cursor selected highlighted active",
  },
  {
    code: "L11",
    name: "Priority bar",
    description:
      "The thin colored line at the left of every issue. Red is critical, orange high, violet medium and gray low; critical also glows, and backlog is barely visible.",
    adjustments: [
      ["Thickness", "A thin line; it could be wide enough to notice at a glance."],
      ["Sign", "Color alone tells the priority; it could add a letter or an icon."],
    ],
    keywords: "stripe severity urgency color line",
  },
  {
    code: "L12",
    name: "Status badge",
    description: "The small colored label with an issue's status, shown in comfortable rows.",
    adjustments: [["Presence", "Repeats the heading above the group; it could show only where statuses are mixed."]],
    keywords: "pill tag state blocked open closed",
  },
  {
    code: "L13",
    name: "Empty list",
    description: "Takes the place of the issues when none match the search or filter, or when a project has none.",
    adjustments: [
      ["Action", "Text only; it could offer a button that clears the search and filters."],
      ["Advice", "Suggests creating an issue even when a filter hides them all; it could mention the filter."],
    ],
    keywords: "no issues found no results blank state",
  },
  {
    code: "L14",
    name: "Loading list",
    description: "Takes the place of the issues while they load.",
    adjustments: [
      ["Appearance", "Plain words; it could show gray outlines of rows."],
      ["Earlier issues", "Disappear while loading; they could stay until the new ones arrive."],
    ],
    keywords: "loading issues placeholder wait skeleton",
  },
  {
    code: "L15",
    name: "In-progress pulse",
    description: "The clock of an issue in progress, which slowly fades in and out.",
    adjustments: [
      ["Speed", "One slow pulse after another; it could stand still or pulse only after a change."],
      ["Strength", "Fades to half; it could fade less."],
    ],
    keywords: "blinking animation status icon clock working",
    clip: true,
  },
  {
    code: "K01",
    name: "Kanban board",
    description: "The issues as cards, in one column for each status. It scrolls sideways when the columns don't fit.",
    adjustments: [
      ["Closed issues", "Have a column like any other status; they could be hidden or folded."],
      ["Width", "Columns keep their width and the board scrolls; they could shrink to fit."],
    ],
    keywords: "board view swimlanes cards columns",
  },
  {
    code: "K02",
    name: "Board column",
    description: "All issues with one status, below a heading with their number. Each column scrolls by itself.",
    adjustments: [
      ["Order", "As the server lists the issues; the most urgent could come first."],
      ["Count", "The number only; it could warn when too many issues are in progress."],
    ],
    keywords: "lane list status in progress",
  },
  {
    code: "K03",
    name: "Board card",
    description: "One issue on the board. A click opens it, and dragging it to another column changes its status.",
    adjustments: [
      ["Contents", "Leaves out the assignee; it could be added next to the project."],
      ["Title length", "Two lines at most; it could show the whole title."],
    ],
    keywords: "kanban tile ticket draggable",
  },
  {
    code: "K04",
    name: "Drop target",
    description:
      "The column under a dragged card, outlined to show that letting go moves the card there. An empty column also says “Drop here”.",
    adjustments: [["Outline", "Goes around the whole column; it could mark just the place where the card lands."]],
    keywords: "drag and drop highlight move ring",
  },
  {
    code: "K05",
    name: "Empty column",
    description: "A column without issues on the board.",
    adjustments: [["Size", "As wide as a full column; it could narrow to its heading."]],
    keywords: "no issues blank lane",
  },
  {
    code: "D01",
    name: "Issue panel",
    description:
      "Everything about one issue, in a panel over the right side of the window. The rest of the dashboard is dimmed until it closes.",
    adjustments: [
      ["Width", "Covers most of a small window; it could be narrower or resizable."],
      ["Background", "Dims the list and blocks it; the list could stay usable beside the panel."],
    ],
    keywords: "detail sheet drawer sidebar side panel",
  },
  {
    code: "D02",
    name: "Title field",
    description:
      "The issue's title, turned into a field by a click. Enter or a click elsewhere saves it, and Escape leaves it as it was.",
    adjustments: [
      ["Saving", "A click elsewhere saves; it could discard the change or ask."],
      ["Length", "One line, so long titles scroll; it could wrap."],
    ],
    keywords: "rename edit heading input inline",
  },
  {
    code: "D03",
    name: "Status menu",
    description:
      "Lists the statuses an issue can have, from the colored button at the top of the issue panel. A choice applies at once.",
    adjustments: [
      ["Choices", "All five statuses, always; it could leave out those that make no sense next."],
      ["Closing", "Applies at once; it could ask for a reason."],
    ],
    keywords: "dropdown state change open in progress blocked deferred closed",
  },
  {
    code: "D04",
    name: "Priority menu",
    description: "Lists the five priorities, from the button next to the status. A choice applies at once.",
    adjustments: [
      ["Order", "Most urgent first; it could start with the usual one."],
      ["Shortcut", "Mouse only; the priorities could get number keys as the statuses have."],
    ],
    keywords: "dropdown critical high medium low backlog severity",
  },
  {
    code: "D05",
    name: "Pin button",
    description: "Pins the issue, or unpins it when it is already pinned.",
    adjustments: [
      ["Effect", "Changes only this button; pinned issues could move to the top of the list."],
      ["Label", "An icon only; it could say Pin."],
    ],
    keywords: "favorite star keep thumbtack bookmark",
  },
  {
    code: "D06",
    name: "Delete confirmation",
    description:
      "Asks before an issue is deleted. It opens below the panel's controls, and nothing is deleted until Delete issue is pressed.",
    adjustments: [
      ["Placement", "Pushes the content of the panel down; it could be a dialog in the middle."],
      ["Safety", "One click deletes for good; it could offer an undo instead."],
    ],
    keywords: "remove warning are you sure danger alert",
  },
  {
    code: "D07",
    name: "Description",
    description:
      "The issue's text, with its lists and emphasis formatted. The pencil starts editing, and Notes looks and works the same way.",
    adjustments: [
      ["Length", "Always shown in full; long texts could fold."],
      ["Editing", "Starts from the pencil; a click on the text could start it, as in the title."],
    ],
    keywords: "body markdown details notes text",
  },
  {
    code: "D08",
    name: "Text editor",
    description: "Replaces the description or the notes while they are edited. Nothing changes until Save is pressed.",
    adjustments: [
      ["Height", "The same for every text; it could grow with it."],
      ["Preview", "Plain Markdown only; it could show the result beside it."],
    ],
    keywords: "edit textarea markdown field save cancel",
  },
  {
    code: "D09",
    name: "Label list",
    description: "The issue's labels in the issue panel. The cross removes one, and Add opens a field for a new one.",
    adjustments: [
      ["Adding", "Any text becomes a label; it could suggest those already in use."],
      ["Removing", "The cross always shows and acts at once; it could show under the pointer only."],
    ],
    keywords: "tags chips add remove",
  },
  {
    code: "D10",
    name: "Schedule",
    description: "When the issue is due and until when it is deferred. A date that has passed turns red.",
    adjustments: [
      ["Date style", "Counts days when a date is near or past; it could always show the date."],
      ["Place", "Below the text; a due date could sit next to the status."],
    ],
    keywords: "due date deadline overdue deferred calendar",
  },
  {
    code: "D11",
    name: "Worktree / Branch Diff",
    description:
      "The code changes of the Git branch or worktree whose name contains the issue's ID. They appear after Load diff is pressed.",
    adjustments: [
      ["Loading", "Waits for a click; it could load with the issue."],
      ["Lines", "Plain text; added and removed lines could be marked in green and red."],
    ],
    keywords: "git changes patch code comparison",
  },
  {
    code: "D12",
    name: "Dependencies",
    description: "The issues that hold this one up, and those waiting for it. A click on one opens it.",
    adjustments: [
      ["Order", "Blockers first; the issues that wait could be folded away."],
      ["Closed blockers", "Stay in the list; they could disappear."],
    ],
    keywords: "blocked by blocks linked related issues",
  },
  {
    code: "D13",
    name: "Activity",
    description: "What happened to the issue, one line per change. Only the first ten are listed.",
    adjustments: [
      ["Length", "Stops at ten changes; a click could show the rest."],
      ["Person", "Says what changed but not who did it; it could name them."],
    ],
    keywords: "history timeline events log changes",
  },
  {
    code: "D14",
    name: "Comments",
    description: "What people wrote about the issue, each in its own box with the author and time.",
    adjustments: [
      ["Writing", "Comments can only be read; a field for a new one could follow them."],
      ["Order", "As they come; the newest could be first."],
    ],
    keywords: "discussion notes replies conversation",
  },
  {
    code: "D15",
    name: "Details",
    description: "The issue's type, assignee and dates, near the end of the issue panel.",
    adjustments: [
      ["Place", "Near the end of the panel; the assignee could move up to the status."],
      ["Editing", "For reading only; type and assignee could be changed here."],
    ],
    keywords: "metadata properties created updated assignee type",
  },
  {
    code: "D16",
    name: "Panel entrance",
    description: "The issue panel slides in from the right while the rest of the window dims. It leaves the same way.",
    adjustments: [
      ["Duration", "Half a second; it could be shorter or skipped."],
      ["Direction", "Comes from the right edge; it could fade in where it stands."],
    ],
    keywords: "animation slide open transition overlay",
    clip: true,
    note: "Half speed",
  },
  {
    code: "W01",
    name: "New Issue form",
    description: "Opens from the New Issue button above the list. Only the project and the title are required.",
    adjustments: [
      ["Fields", "No labels, assignee or due date; any of them could be added."],
      ["After saving", "Returns to the list; it could open the new issue."],
    ],
    keywords: "create add ticket dialog modal",
  },
  {
    code: "W02",
    name: "Form error",
    description:
      "Says what is missing or went wrong, above the buttons of the form. The dialog for managing projects shows the same kind of box.",
    adjustments: [["Placement", "Above the buttons; it could sit beside the field it is about."]],
    keywords: "validation warning failed message red",
  },
  {
    code: "W03",
    name: "Manage Projects",
    description:
      "Lists the folders the dashboard reads issues from, and adds new ones. It opens from the sliders at the top of the sidebar.",
    adjustments: [
      ["Adding", "A path has to be typed; it could offer a folder chooser."],
      ["Explanation", "Always at the top; it could be folded once projects exist."],
    ],
    keywords: "settings configuration project paths add folder dialog",
  },
  {
    code: "W04",
    name: "Unreadable project",
    description:
      "A folder in Manage Projects where no issues can be read. The reason replaces the project's name and count.",
    adjustments: [
      ["Repair", "Only shows the reason; it could offer the likely folder."],
      ["Order", "Stays among the others; broken folders could come first."],
    ],
    keywords: "error invalid path missing warning broken",
  },
];
