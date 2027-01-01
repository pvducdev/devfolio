import { useHotkey } from "@tanstack/react-hotkeys";
import { Expand, GitBranch, Settings, Shrink } from "lucide-react";
import { useBoolean } from "usehooks-ts";

import AssistantTrigger from "@/components/assistant/trigger";
import ButtonWithTooltip from "@/components/common/button-with-tooltip";
import {
  HOTKEYS,
  getDisplayKeys,
} from "@/components/keyboard-shortcuts/hotkeys";
import KeyboardShortcutsModal from "@/components/keyboard-shortcuts/modal";
import LanguageSwitcher from "@/components/layout/language-switcher";
import RepoStarLink from "@/components/layout/repo-star-link";
import {
  useAppLayoutActions,
  useIsStretchLayout,
} from "@/components/layout/store";
import ResumeDialog from "@/components/resume-viewer/resume-dialog";
import AppSearch from "@/components/search/app-search";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SITE_CONFIG } from "@/config/site";
import {
  ui_layout_normal,
  ui_layout_stretch,
  ui_settings_language,
  ui_settings_shortcuts,
  ui_settings_title,
} from "@/paraglide/messages.js";

const getInitials = (text: string) =>
  text
    .split(" ")
    .map((word) => word.replaceAll(/[^a-zA-Z0-9]/gu, "")[0]?.toUpperCase())
    .filter(Boolean)
    .join("");

export default function Header() {
  const isStretchLayout = useIsStretchLayout();
  const { toggleStretchLayout } = useAppLayoutActions();
  const {
    value: isShortcutsOpen,
    toggle: toggleShortcuts,
    setValue: setIsShortcutsOpen,
  } = useBoolean(false);

  useHotkey(HOTKEYS.toggleLayout, toggleStretchLayout, { ignoreInputs: true });
  useHotkey(HOTKEYS.showShortcuts, toggleShortcuts, { ignoreInputs: true });

  return (
    <header className="flex h-8 w-full items-center justify-between bg-sidebar">
      <div className="flex items-center pl-3">
        <ButtonWithTooltip
          className="group size-3 rounded-full bg-green-500 hover:bg-green-500"
          onClick={toggleStretchLayout}
          size="icon"
          tooltip={isStretchLayout ? ui_layout_normal() : ui_layout_stretch()}
        >
          {isStretchLayout ? (
            <Shrink className="size-2 opacity-0 transition-opacity group-hover:opacity-100" />
          ) : (
            <Expand className="size-2 opacity-0 transition-opacity group-hover:opacity-100" />
          )}
        </ButtonWithTooltip>
        <div className="ml-14 flex items-center space-x-2">
          <Badge className="rounded bg-primary px-1 text-primary-foreground hover:bg-primary/90">
            {getInitials(SITE_CONFIG.title)}
          </Badge>
          <p className="font-medium text-xs">{SITE_CONFIG.title}</p>
        </div>
        <div className="ml-10 flex items-center space-x-2">
          <GitBranch className="size-4" />
          <p className="font-medium text-xs">v{SITE_CONFIG.version}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2 pr-1">
        <ResumeDialog className="mr-32 flex items-center space-x-2" />
        <AssistantTrigger />
        <AppSearch />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <ButtonWithTooltip
                className="size-7"
                size="icon"
                tooltip={ui_settings_title()}
                variant="ghost"
              >
                <Settings className="size-4" />
              </ButtonWithTooltip>
            }
          />
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>{ui_settings_language()}</DropdownMenuLabel>
            <LanguageSwitcher />
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={toggleShortcuts}>
                {ui_settings_shortcuts()}
                <DropdownMenuShortcut>
                  {getDisplayKeys("showShortcuts").join("")}
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <RepoStarLink />
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <KeyboardShortcutsModal
          onOpenChange={setIsShortcutsOpen}
          open={isShortcutsOpen}
        />
      </div>
    </header>
  );
}
