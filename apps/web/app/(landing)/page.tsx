import type { Metadata } from "next";
import { RedirectIfAuthenticated } from "@/features/landing/components/redirect-if-authenticated";
import { CommerceHomePage } from "@/features/commerce/commerce-home-page";

export const metadata: Metadata = {
  title: "电商智能运营工作台 — 面向 Amazon 运营的多智能体协作平台",
  description:
    "把今天的经营判断交给一支会协作的智能体团队：每日有序清单、证据与反证、独立 Eval 复核和可追溯的经营闭环。",
};

export default function LandingPage() {
  return (
    <>
      <RedirectIfAuthenticated />
      <CommerceHomePage />
    </>
  );
}
