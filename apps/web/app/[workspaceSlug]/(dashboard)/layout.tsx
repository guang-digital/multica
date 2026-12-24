"use client";

import { Suspense } from "react";
import { useCurrentWorkspace, useWorkspacePaths } from "@multica/core/paths";
import { useIsGuest } from "@multica/core/permissions";
import { DashboardLayout } from "@multica/views/layout";
import { AppLink, useNavigation } from "@multica/views/navigation";
import { SearchCommand } from "@multica/views/search";
import { FloatingChat } from "@multica/views/chat/floating-chat";
import { WebNotificationBridge } from "@/components/web-notification-bridge";
import { WorkspaceDocumentTitle } from "@/platform/workspace-document-title";

function CommerceNavigation() {
  const paths = useWorkspacePaths();
  const { pathname } = useNavigation();
  const isGuest = useIsGuest(useCurrentWorkspace()?.id);
  if (isGuest) return null;
  const sections = [
    { label: "运营任务", href: paths.issues() },
    { label: "协作团队", href: paths.squads() },
    { label: "智能体", href: paths.agents() },
    { label: "技能库", href: paths.skills() },
    { label: "自动化", href: paths.autopilots() },
    { label: "运行环境", href: paths.runtimes() },
  ];

  return (
    <nav
      aria-label="电商智能运营工作台"
      className="flex min-w-0 shrink-0 items-center gap-3 overflow-x-auto border-b border-border px-3 py-2"
    >
      <span className="shrink-0 text-label font-semibold text-foreground">
        电商运营
      </span>
      {sections.map(({ label, href }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <AppLink
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-nav-item px-2 py-1 text-label outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring ${
              active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            {label}
          </AppLink>
        );
      })}
    </nav>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* useSearchParams requires a Suspense boundary in the app router. Sits
          outside DashboardLayout so the tab is named while the guard is still
          resolving the workspace. */}
      <Suspense fallback={null}>
        <WorkspaceDocumentTitle />
      </Suspense>
      <DashboardLayout
        extra={
          <>
            <SearchCommand />
            <WebNotificationBridge />
            <FloatingChat />
          </>
        }
      >
        <CommerceNavigation />
        {children}
      </DashboardLayout>
    </>
  );
}
