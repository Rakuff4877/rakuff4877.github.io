import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: { default: "Rapha AI — Law · Tax · AI", template: "%s · Rapha AI" },
  description:
    "AI projects at the intersection of tax and law — research workflows, briefings and tools, and how their work is checked against primary sources.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${interTight.variable}`}>
        <div className="lg:p-5 xl:px-[4.5vw] xl:py-5 print:p-0">
          <div className="mx-auto flex min-h-dvh max-w-[1200px] bg-card lg:min-h-[calc(100dvh-2.5rem)] lg:rounded-[20px]">
            <Sidebar />
            <div className="min-w-0 flex-1">
              <MobileNav />
              <main className="px-5 pb-20 pt-8 sm:px-8 lg:px-11 lg:pt-11 print:p-0">{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
