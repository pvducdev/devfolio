import { useHotkey } from "@tanstack/react-hotkeys";

import { HOTKEYS } from "@/components/keyboard-shortcuts/hotkeys";
import { useActiveTabId } from "@/components/tabs/store";
import { useTabActions } from "@/components/tabs/use-tab-actions";

export const useTabShortcuts = () => {
  const activeTabId = useActiveTabId();
  const { close, closeAll } = useTabActions();

  useHotkey(HOTKEYS.closeTab, () => {
    if (activeTabId) {
      close(activeTabId);
    }
  });

  useHotkey(HOTKEYS.closeAllTabs, closeAll);
};
