import createOxfmtConfig from "@alexgorbatchev/typescript-ai-policy/oxfmt-config";

// Installed or written by the ui-glossary tool, whose updates refuse to replace edited files.
const glossaryTool = [
  "glossary/{changes,media,record,refresh,sources}.mjs",
  "glossary/site/{glossary,labels,previews,search,theme,viewer}.js",
  "glossary/site/{glossary.css,index.html,screens.js}",
  "glossary/{seen,tool}.json",
];

export default createOxfmtConfig(() => ({
  ignorePatterns: ["vendor/**", ...glossaryTool],
}));
