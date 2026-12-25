import { expect, test } from "@playwright/test";
import { runStories } from "@alexgorbatchev/storybook-test-runner-bun";

test("Storybook play tests", async ({ baseURL }) => {
  if (!baseURL) throw new Error("Storybook URL is missing");
  const results = await runStories({ url: baseURL, includeTags: ["test"], isolation: "component", timeout: 60_000 });
  expect(results.length).toBeGreaterThan(0);
  for (const result of results) {
    expect.soft(result.error, `${result.story.title}: ${result.story.name}`).toBeUndefined();
  }
});
