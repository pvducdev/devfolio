import { createIsomorphicFn } from "@tanstack/react-start";
import { getParser } from "bowser";
import type { Parser } from "bowser";

const SUPPORTED_BROWSERS = {
  chrome: ">=111",
  chromium: ">=111",
  edge: ">=111",
  electron: ">=28",
  firefox: ">=121",
  heytap: ">=0",
  ladybird: ">=0",
  opera: ">=105",
  safari: ">=16.4",
  uc: ">=0",
  vivaldi: ">=6.5",
  vivo: ">=0",
} satisfies Parser.checkTree;

export const isMobile = createIsomorphicFn()
  .server(() => false)
  .client(() => getParser(navigator.userAgent).getPlatformType() === "mobile");

export const isSupportedUserAgent = (userAgent: string): boolean =>
  getParser(userAgent).satisfies(SUPPORTED_BROWSERS) ?? false;

export const isSupportedBrowser = createIsomorphicFn()
  .server(() => false)
  .client(() => isSupportedUserAgent(navigator.userAgent));

export const isServer = createIsomorphicFn()
  .server(() => true)
  .client(() => false);
