import type { HotkeyChord } from "@tanstack/react-hotkeys";

export const HOTKEYS = {
  assistant: "Mod+J",
  closeAllTabs: "Alt+Shift+W",
  closeTab: "Alt+W",
  search: "Mod+K",
  showShortcuts: "Mod+Alt+K",
  toggleLayout: "Mod+Shift+F",
} as const satisfies Record<string, HotkeyChord>;

export type HotkeyId = keyof typeof HOTKEYS;

export const HOTKEY_GROUPS = {
  general: ["search", "assistant", "toggleLayout", "showShortcuts"],
  tabs: ["closeTab", "closeAllTabs"],
} as const satisfies Record<string, readonly HotkeyId[]>;

const KEY_SYMBOLS = {
  Alt: "⌥",
  Mod: "⌘",
  Shift: "⇧",
} as const;

type ModifierKey = keyof typeof KEY_SYMBOLS;

const isModifier = (key: string): key is ModifierKey => key in KEY_SYMBOLS;

export const getDisplayKeys = (id: HotkeyId): string[] =>
  HOTKEYS[id]
    .split("+")
    .map((key) => (isModifier(key) ? KEY_SYMBOLS[key] : key));
