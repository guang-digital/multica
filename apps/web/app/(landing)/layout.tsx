import { getRequestLocale } from "@/lib/request-locale";

export default async function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialLocale = await getRequestLocale();
  return (
    <div lang={initialLocale} className="landing-light h-full overflow-x-hidden overflow-y-auto bg-[#f7f4ee]">
      {children}
    </div>
  );
}
