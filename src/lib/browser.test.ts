import { describe, expect, it } from "vite-plus/test";

import { isSupportedUserAgent } from "@/lib/browser";

const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8)";
const CHROME = "AppleWebKit/537.36 (KHTML, like Gecko) Chrome";

describe("isSupportedUserAgent", () => {
  it.each([
    ["Chrome", `${ANDROID} ${CHROME}/120.0.0.0 Mobile Safari/537.36`],
    [
      "Vivo",
      `${ANDROID} ${CHROME}/120.0.0.0 Mobile Safari/537.36 VivoBrowser/20.1.0.0`,
    ],
    [
      "HeyTap",
      `${ANDROID} ${CHROME}/120.0.0.0 Mobile Safari/537.36 HeyTapBrowser/45.10.0.0`,
    ],
    [
      "UC Browser",
      `${ANDROID} ${CHROME}/120.0.0.0 UCBrowser/15.5.0.1200 Mobile Safari/537.36`,
    ],
    [
      "Ladybird",
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Ladybird/1.0 Chrome/140.0.0.0 Safari/537.36",
    ],
  ])("accepts %s", (_name, userAgent) => {
    expect(isSupportedUserAgent(userAgent)).toBe(true);
  });

  it("rejects Chrome below the supported version", () => {
    const userAgent = `${ANDROID} ${CHROME}/100.0.0.0 Mobile Safari/537.36`;
    expect(isSupportedUserAgent(userAgent)).toBe(false);
  });
});
