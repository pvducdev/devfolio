import { useHotkey } from "@tanstack/react-hotkeys";
import { Dog } from "lucide-react";

import ButtonWithTooltip from "@/components/common/button-with-tooltip";
import {
  HOTKEYS,
  getDisplayKeys,
} from "@/components/keyboard-shortcuts/hotkeys";
import { useAppLayoutActions } from "@/components/layout/store";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { SITE_CONFIG } from "@/config/site";
import { assistant_tooltip } from "@/paraglide/messages.js";

export default function AssistantTrigger() {
  const { togglePanel } = useAppLayoutActions();

  const onToggleAssistant = () => {
    togglePanel("assistant");
  };

  useHotkey(HOTKEYS.assistant, onToggleAssistant, { ignoreInputs: true });

  return (
    <ButtonWithTooltip
      className="size-7"
      onClick={onToggleAssistant}
      size="icon"
      tooltip={
        <div className="flex items-center space-x-2">
          <span>{assistant_tooltip({ name: SITE_CONFIG.assistant.name })}</span>
          <KbdGroup>
            {getDisplayKeys("assistant").map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </KbdGroup>
        </div>
      }
      variant="ghost"
    >
      <Dog />
    </ButtonWithTooltip>
  );
}
