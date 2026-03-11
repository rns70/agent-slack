import { describe, expect, test } from "bun:test";
import { toSearchResultMessage } from "../src/slack/search-messages.ts";

describe("toSearchResultMessage", () => {
  test("preserves message locators and adds channel metadata", () => {
    const result = toSearchResultMessage({
      workspace_url: "https://round-ai.slack.com",
      channel_name: "development",
      message: {
        channel_id: "C123",
        ts: "1773232122.792289",
        thread_ts: "1773232000.000001",
        author: { user_id: "U123" },
        content: "PR is opened!",
      },
    });

    expect(result.channel_id).toBe("C123");
    expect(result.thread_ts).toBe("1773232000.000001");
    expect(result.channel_name).toBe("development");
    expect(result.url).toBe(
      "https://round-ai.slack.com/archives/C123/p1773232122792289?thread_ts=1773232000.000001&cid=C123",
    );
  });
});
