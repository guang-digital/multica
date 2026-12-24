"use client";

import { useState } from "react";
import { CircleHelp, Keyboard } from "@multica/ui/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@multica/ui/components/ui/dropdown-menu";
import { TooltipHint } from "@multica/ui/components/common/tooltip-hint";
import { useConfigStore } from "@multica/core/config";
import { useWorkspacePaths } from "@multica/core/paths";
import { AppLink } from "../navigation";
import { useT } from "../i18n";
import { RAIL_ICON_BUTTON_CLASS } from "./rail-styles";

/**
 * Help trigger for the classic rail. Self-hosted commerce deployments keep
 * only local entries: shortcuts and the server version. External community
 * links (docs, changelog, GitHub, download) are intentionally omitted.
 */
export function HelpLauncher() {
  const { t } = useT("layout");
  const paths = useWorkspacePaths();
  const serverVersion = useConfigStore((state) => state.serverVersion);
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <TooltipHint label={t(($) => $.help.trigger)} side="right">
        <DropdownMenuTrigger
          aria-label={t(($) => $.help.trigger)}
          className={RAIL_ICON_BUTTON_CLASS}
        >
          <CircleHelp />
        </DropdownMenuTrigger>
      </TooltipHint>
      <DropdownMenuContent align="end" side="right" sideOffset={8} className="min-w-40 max-w-56">
        <DropdownMenuItem render={<AppLink href={`${paths.settings()}?tab=shortcuts`} />}>
          <Keyboard className="h-3.5 w-3.5" />
          {t(($) => $.account.shortcuts)}
        </DropdownMenuItem>
        {serverVersion && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal break-words">
                {t(($) => $.help.server_version, { version: serverVersion })}
              </DropdownMenuLabel>
            </DropdownMenuGroup>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
