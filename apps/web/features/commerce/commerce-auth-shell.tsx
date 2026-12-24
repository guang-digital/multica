"use client";

import type { ReactNode } from "react";
import {
  Check,
  Gauge,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Users,
} from "@multica/ui/icons";
import { CommerceLockup } from "./brand";

const FLOW = [
  { title: "每日有序清单", body: "最多三项优先事项，三分钟判断首查、依据与复查时间。" },
  { title: "证据与反证", body: "每条建议带数据口径、证据缺口和相左信号，不藏着说。" },
  { title: "独立 Eval 复核", body: "执行与效果分开评估，避免自己证明自己正确。" },
];

/**
 * Shared left/right frame for the sign-in page: the commerce narrative on the
 * left, the native sign-in form on the right. Keeps the existing login flow
 * (email code, CLI callback, OAuth) untouched — it only supplies the shell.
 */
export function CommerceAuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="landing-light flex min-h-svh bg-[#f7f4ee] text-[#14201b] antialiased">
      {/* Narrative panel */}
      <aside className="relative hidden w-[46%] max-w-[640px] flex-col justify-between overflow-hidden bg-[#0f3327] px-10 py-10 text-[#edf4ef] lg:flex xl:px-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(245,178,76,0.22),transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 size-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(74,168,132,0.25),transparent_65%)]"
        />

        <div className="relative">
          <a href="/" className="inline-flex rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#f5b24c]">
            <CommerceLockup tone="light" />
          </a>
        </div>

        <div className="relative my-10 max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-[#f5b24c]">
            <Sparkles className="size-3.5" aria-hidden />
            面向 Amazon 运营的多智能体工作台
          </span>
          <h2 className="mt-5 text-[30px] leading-[1.2] font-semibold tracking-tight text-white xl:text-[36px]">
            把今天的经营判断，
            <br />
            交给一支会协作的智能体团队
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-[#b9d2c7]">
            登录后进入你的电商运营工作区：今日清单、岗位团队、技能库、自动化与运行记录，都在一个地方。
          </p>

          <ul className="mt-8 space-y-4">
            {FLOW.map((item, index) => (
              <li key={item.title} className="flex gap-3.5">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.07] font-mono text-[11px] font-medium text-[#f5b24c]">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-5.5 text-[#a9c9bc]">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid grid-cols-2 gap-3 text-[12px] text-[#cfe0d8]">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-3">
            <Users className="size-4 shrink-0 text-[#8fb8a7]" aria-hidden />
            <span>11 个岗位按需协作</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-3">
            <ListChecks className="size-4 shrink-0 text-[#8fb8a7]" aria-hidden />
            <span>首页最多三项清单</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-3">
            <ShieldCheck className="size-4 shrink-0 text-[#8fb8a7]" aria-hidden />
            <span>证据缺口显式标注</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-3">
            <Gauge className="size-4 shrink-0 text-[#8fb8a7]" aria-hidden />
            <span>独立 Eval 复核结果</span>
          </div>
        </div>
      </aside>

      {/* Sign-in panel */}
      <main className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:hidden">
          <a href="/" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f]">
            <CommerceLockup />
          </a>
          <span className="text-xs font-medium text-[#637169]">内测版</span>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-sm">
            <div className="mb-6 text-center lg:hidden">
              <p className="text-xs font-medium tracking-[0.14em] text-[#0f6b4f] uppercase">Agentic Commerce</p>
              <p className="mt-2 text-[15px] leading-6 text-[#5b6a62]">电商运营 · 多智能体协作工作台</p>
            </div>
            {children}
          </div>
        </div>

        <footer className="px-5 pb-6 text-center text-xs leading-5 text-[#8a9a91] sm:px-8">
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-[#0f6b4f]" aria-hidden />
            内测阶段，仅限授权成员使用
          </span>
        </footer>
      </main>
    </div>
  );
}
