import { BarChart3, CalendarClock, FileSearch, type IconComponent } from "@multica/ui/icons";
import en from "../../locales/en/autopilots.json";
import es from "../../locales/es/autopilots.json";
import fr from "../../locales/fr/autopilots.json";
import ja from "../../locales/ja/autopilots.json";
import ko from "../../locales/ko/autopilots.json";
import ptBR from "../../locales/pt-BR/autopilots.json";
import ru from "../../locales/ru/autopilots.json";
import zhHans from "../../locales/zh-Hans/autopilots.json";
import zhHant from "../../locales/zh-Hant/autopilots.json";
import { parseCron } from "./schedule-editor/cron-mapping";
import type { ScheduleConfig } from "./schedule-editor/model";

export interface AutopilotTemplate {
  id: "daily_operations" | "due_reviews" | "weekly_strategy";
  seedTitle: string;
  prompt: string;
  icon: IconComponent;
  schedule: ScheduleConfig;
}

// Plans created from a template persist the creator's localized title.
const translations = [en, es, fr, ja, ko, ptBR, ru, zhHans, zhHant];

export function templateTitles(template: AutopilotTemplate) {
  return new Set([
    template.seedTitle,
    ...translations.map((messages) => messages.templates[template.id].title),
  ]);
}

export const AUTOPILOT_TEMPLATES: AutopilotTemplate[] = [
  {
    id: "daily_operations",
    seedTitle: "电商 · 每日经营诊断",
    prompt: "核对获授权的太平洋业务日批次，由经营总控协调数据质量和有关专项，交付每位运营最多三项的优先清单。缺少授权批次时只记录数据缺口。",
    icon: BarChart3,
    schedule: parseCron("0 9 * * *", "America/Los_Angeles"),
  },
  {
    id: "due_reviews",
    seedTitle: "电商 · 到期执行与效果复查",
    prompt: "检查已到复查日期的授权任务，由执行评估和效果评估独立确认动作与成熟结果。保留异议与证据。不得代替人工执行或将采纳率当作增量效果。",
    icon: CalendarClock,
    schedule: parseCron("0 11 * * *", "America/Los_Angeles"),
  },
  {
    id: "weekly_strategy",
    seedTitle: "电商 · 周度策略回测",
    prompt: "复核本周已成熟且获授权的案例，提出可验证的候选策略和可回退版本。由策略迭代独立回测，知识管理记录证据；等待人工批准发布。",
    icon: FileSearch,
    schedule: parseCron("0 10 * * 1", "America/Los_Angeles"),
  },
];
