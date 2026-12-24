import createOxlintConfig from "@alexgorbatchev/typescript-ai-policy/oxlint-config";

// Installed by the ui-glossary tool, whose updates refuse to replace edited files.
const glossaryTool = [
  "glossary/{changes,media,record,refresh,sources}.mjs",
  "glossary/site/{glossary,labels,previews,search,theme,viewer}.js",
];

export default createOxlintConfig(() => ({
  ignorePatterns: ["coverage", "dist", ...glossaryTool],
  rules: {
    "no-var": "error",
  },
}));
