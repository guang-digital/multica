import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Box,
  Brain,
  BriefcaseBusiness,
  Check,
  CircleCheck,
  Database,
  FileText,
  Gauge,
  Layers3,
  ListChecks,
  Megaphone,
  PlugZap,
  Shield,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
} from "@multica/ui/icons";
import { CommerceLockup, CommerceMark } from "./brand";

const NAV_LINKS = [
  { label: "岗位团队", href: "#team" },
  { label: "经营闭环", href: "#loop" },
  { label: "协作原则", href: "#principles" },
];

const PRINCIPLES = [
  {
    title: "证据先行",
    body: "每个判断都带数据来源、口径和缺口，先核验再下结论。",
    icon: ShieldCheck,
  },
  {
    title: "人做决定",
    body: "智能体给建议和反证，外部动作始终由授权人员在官方后台执行并回站登记。",
    icon: Shield,
  },
  {
    title: "独立 Eval",
    body: "执行评估与效果评估分开复核，区分建议、动作和真正成熟的结果。",
    icon: Gauge,
  },
  {
    title: "持续积累",
    body: "复盘沉淀为可检索案例与策略候选，经过独立回测与审批再发布。",
    icon: Brain,
  },
];

const ROLE_GROUPS = [
  {
    name: "决策与复盘",
    hint: "统筹优先级与经营结论",
    roles: [
      { name: "经营总控", duty: "汇总信号、排序今日清单、组织跨岗协作", leader: true },
      { name: "经营复盘", duty: "复盘周期经营结果，提炼可复用经验" },
    ],
  },
  {
    name: "增长执行",
    hint: "围绕商品、价格、流量与选品",
    roles: [
      { name: "商详优化", duty: "检查卖点表达、图文信息与转化阻碍" },
      { name: "价格策略", duty: "结合成本与利润空间评估价格动作" },
      { name: "广告投放", duty: "核对投放结构、预算与归因质量" },
      { name: "选品研究", duty: "跟踪细分需求与竞品变化（预留）" },
    ],
  },
  {
    name: "独立验证",
    hint: "防止自证与遗漏",
    roles: [
      { name: "执行评估", duty: "核对建议是否被完整、正确地执行" },
      { name: "效果评估", duty: "评估可归因的增量贡献利润" },
      { name: "策略迭代", duty: "把验证过的经验转成候选策略" },
    ],
  },
  {
    name: "数据底座",
    hint: "让证据可靠、知识可查",
    roles: [
      { name: "数据质量", duty: "校验口径一致性与异常数据" },
      { name: "知识管理", duty: "维护团队知识、案例与引用关系" },
    ],
  },
];

const LOOP_STEPS = [
  { step: "01", title: "事前快照", body: "在决策时点冻结店铺、商品、广告与成本证据。", icon: Database },
  { step: "02", title: "专项判断", body: "对应岗位给出建议，同时列出反证与证据缺口。", icon: Search },
  { step: "03", title: "交叉复核", body: "多个智能体交叉检查，合并同源问题并按影响排序。", icon: Users },
  { step: "04", title: "人工决定", body: "授权人员确认、改序或拒绝，外部动作在官方后台执行并登记。", icon: Check },
  { step: "05", title: "独立 Eval", body: "执行与效果分开评估，保留未执行、替代与遗漏的分母。", icon: Gauge },
  { step: "06", title: "策略迭代", body: "沉淀案例与候选策略，独立回测验证后再审批发布或回退。", icon: Sparkles },
];

const TODAY_SIGNALS = [
  {
    tag: "复查",
    title: "低利润空间下的品牌词增投",
    why: "先核对贡献利润与库存，再判断是否值得追加预算。",
    owner: "价格策略 · 广告投放",
    status: "交叉复核中",
    tone: "amber" as const,
    icon: Megaphone,
  },
  {
    tag: "缺货",
    title: "主码缺货影响主推款转化",
    why: "替换主推卖点表达，并同步调整广告节奏，避免无效花费。",
    owner: "商详优化 · 广告投放",
    status: "证据待补齐",
    tone: "rose" as const,
    icon: Box,
  },
  {
    tag: "信号",
    title: "流量下降但 USP 上升",
    why: "先合并同源问题，再决定是否调整价格或商详。",
    owner: "经营总控 · 经营复盘",
    status: "待人工决定",
    tone: "emerald" as const,
    icon: BarChart3,
  },
];

const TONE_STYLES = {
  amber: "border-[#f0c67e] bg-[#fdf3e1] text-[#8a5a12]",
  rose: "border-[#f2b8a8] bg-[#fdeee9] text-[#9c3d26]",
  emerald: "border-[#9fd4bf] bg-[#e8f5ef] text-[#0f6b4f]",
};

export function CommerceHomePage() {
  return (
    <div className="min-h-full bg-[#f7f4ee] text-[#14201b] antialiased">
      <header className="sticky top-0 z-40 border-b border-[#14201b]/8 bg-[#f7f4ee]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="/" aria-label="电商智能运营工作台首页" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f]">
            <CommerceLockup />
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="首页导航">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#435249] transition-colors hover:bg-[#14201b]/5 hover:text-[#14201b]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="/login"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0f6b4f] px-4 text-sm font-medium text-[#f8f6ef] shadow-[0_1px_2px_rgba(15,107,79,0.3)] transition-colors hover:bg-[#0b5740]"
          >
            登录工作台
            <ArrowRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(240,163,59,0.22),transparent_65%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-24 left-[-12%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(15,107,79,0.16),transparent_65%)]"
          />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24 lg:pb-28">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0f6b4f]/20 bg-white/70 px-3 py-1 text-xs font-medium text-[#0f6b4f]">
                <span className="inline-block size-1.5 rounded-full bg-[#f0a33b]" />
                面向 Amazon 店铺运营的多智能体工作台
              </div>
              <h1 className="mt-6 text-[40px] leading-[1.14] font-semibold tracking-tight text-[#14201b] sm:text-[46px] lg:text-[50px]">
                把今天的经营判断，
                <br />
                交给一支
                <br />
                <span className="text-[#0f6b4f]">会协作的智能体团队</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#4c5b53] sm:text-[17px]">
                从分散的店铺信号里理出最多三项今日优先事项：每条建议都带证据、反证与复查时间；
                外部动作由人确认执行，独立 Eval 复核结果，经验持续沉淀为团队知识。
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="/login"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0f6b4f] px-5 text-[15px] font-medium text-[#f8f6ef] shadow-[0_8px_20px_-8px_rgba(15,107,79,0.5)] transition-colors hover:bg-[#0b5740]"
                >
                  进入运营工作台
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href="#loop"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#14201b]/12 bg-white/70 px-5 text-[15px] font-medium text-[#14201b] transition-colors hover:bg-white"
                >
                  看协作闭环
                  <Workflow className="size-4 text-[#0f6b4f]" aria-hidden />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#637169]">
                <span className="inline-flex items-center gap-1.5">
                  <ListChecks className="size-3.5 text-[#0f6b4f]" aria-hidden />
                  每日有序清单，最多三项
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-[#0f6b4f]" aria-hidden />
                  证据缺口显式标注
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Bot className="size-3.5 text-[#0f6b4f]" aria-hidden />
                  11 个岗位按需唤醒
                </span>
              </div>
            </div>

            {/* Illustrative workspace preview */}
            <div className="relative">
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#0f6b4f]/10 via-transparent to-[#f0a33b]/20 blur-xl" aria-hidden />
              <div className="relative rounded-[22px] border border-[#14201b]/10 bg-white p-5 shadow-[0_24px_60px_-28px_rgba(20,32,27,0.35)]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#7a8880] uppercase">
                      今日经营清单
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#14201b]">先看这三件事</p>
                  </div>
                  <span className="rounded-full border border-[#14201b]/10 bg-[#f7f4ee] px-2.5 py-1 text-[11px] font-medium text-[#637169]">
                    界面示意
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {TODAY_SIGNALS.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-[#14201b]/8 bg-[#fbfaf6] p-4"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#0f6b4f]/10 text-[#0f6b4f]">
                            <Icon className="size-4" aria-hidden />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-semibold text-[#8a9a91]">0{index + 1}</span>
                              <span className={`rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${TONE_STYLES[item.tone]}`}>
                                {item.tag}
                              </span>
                              <span className="text-sm font-semibold text-[#14201b]">{item.title}</span>
                            </div>
                            <p className="mt-1.5 text-[13px] leading-5 text-[#5b6a62]">{item.why}</p>
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <span className="text-[#7a8880]">{item.owner}</span>
                              <span className="rounded-full bg-white px-2 py-0.5 font-medium text-[#435249] ring-1 ring-[#14201b]/8">
                                {item.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#0f3327] px-3.5 py-3 text-[12px] text-[#d5e6dd]">
                  <CommerceMark size={20} />
                  <span className="leading-5">
                    <span className="font-semibold text-white">经营总控</span> 已汇总信号，等待你确认或调整顺序
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section id="principles" className="border-y border-[#14201b]/8 bg-white/60">
          <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-[#14201b]/8 bg-white p-5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-[#0f6b4f]/10 text-[#0f6b4f]">
                    <Icon className="size-4.5" aria-hidden />
                  </div>
                  <h3 className="mt-3.5 text-[15px] font-semibold text-[#14201b]">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-[#5b6a62]">{item.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team */}
        <section id="team" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0f6b4f] uppercase">
              <Users className="size-3.5" aria-hidden />
              按经营分工的智能体团队
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14201b] sm:text-4xl">
              11 个岗位，围绕同一份经营证据协作
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#4c5b53]">
              不是一个大而全的聊天机器人。每个岗位有明确职责、技能和边界，由「电商经营协作」团队按需调度，
              遇到冲突时交叉复核，而不是各自给出一堆结论。
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {ROLE_GROUPS.map((group) => (
              <div key={group.name} className="rounded-2xl border border-[#14201b]/8 bg-white p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#14201b]">{group.name}</h3>
                  <span className="text-xs text-[#7a8880]">{group.hint}</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {group.roles.map((role) => (
                    <div
                      key={role.name}
                      className={`rounded-xl border p-3.5 ${
                        role.leader
                          ? "border-[#0f6b4f]/25 bg-[#eaf4ef]"
                          : "border-[#14201b]/8 bg-[#fbfaf6]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#14201b]">{role.name}</span>
                        {role.leader && (
                          <span className="rounded-full bg-[#0f6b4f] px-1.5 py-0.5 text-[10px] font-medium text-white">
                            团队负责人
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[12px] leading-5 text-[#5b6a62]">{role.duty}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-dashed border-[#0f6b4f]/25 bg-[#0f6b4f]/[0.04] px-5 py-4 text-[13px] text-[#435249]">
            <span className="inline-flex items-center gap-2 font-medium text-[#0f6b4f]">
              <BriefcaseBusiness className="size-4" aria-hidden />
              配套能力
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers3 className="size-3.5" aria-hidden /> 6 项岗位技能
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PlugZap className="size-3.5" aria-hidden /> 运行环境与技能库
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Activity className="size-3.5" aria-hidden /> 暂停可控的自动化日程
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="size-3.5" aria-hidden /> 可追溯的运行记录
            </span>
          </div>
        </section>

        {/* Loop */}
        <section id="loop" className="border-y border-[#14201b]/8 bg-[#0f3327] text-[#edf4ef]">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#f5b24c] uppercase">
                <Workflow className="size-3.5" aria-hidden />
                可追溯的经营闭环
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                从发现信号，到验证结果，每一步都留痕
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#b9d2c7]">
                观察、建议、决定、动作和成熟结果被明确区分。未执行、部分执行、替代方案和重大遗漏都会保留在分母里。
              </p>
            </div>

            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LOOP_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.step}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-colors hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#f5b24c]">{item.step}</span>
                      <Icon className="size-4 text-[#8fb8a7]" aria-hidden />
                    </div>
                    <h3 className="mt-4 text-[15px] font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#b9d2c7]">{item.body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-[#14201b]/8 bg-white px-6 py-12 shadow-[0_24px_60px_-36px_rgba(20,32,27,0.35)] sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(240,163,59,0.25),transparent_65%)]"
            />
            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0f6b4f]/10 px-3 py-1 text-xs font-medium text-[#0f6b4f]">
                <Target className="size-3.5" aria-hidden />
                内测阶段 · 仅限授权成员
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#14201b] sm:text-4xl">
                三分钟，看清今天先做什么
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-[#4c5b53]">
                使用邮箱验证码登录你的运营工作区。已配置的岗位团队、技能库与自动化会自动出现在工作台里。
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="/login"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0f6b4f] px-5 text-[15px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(15,107,79,0.5)] transition-colors hover:bg-[#0b5740]"
                >
                  登录运营工作台
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#637169]">
                  <CircleCheck className="size-4 text-[#0f6b4f]" aria-hidden />
                  无需安装客户端，浏览器直接使用
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#14201b]/8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-[13px] text-[#7a8880] sm:flex-row sm:px-8">
          <CommerceLockup />
          <p>面向 Amazon 店铺运营的多智能体协作工作台 · 内测版</p>
        </div>
      </footer>
    </div>
  );
}
