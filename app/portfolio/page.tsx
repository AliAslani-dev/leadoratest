import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "نمونه‌کارها" };

const items: [string, string][] = [
  ["پروژه اول", "مسئله، کاری که کردید و نتیجه."],
  ["پروژه دوم", "مسئله، کاری که کردید و نتیجه."],
  ["پروژه سوم", "مسئله، کاری که کردید و نتیجه."],
];

export default function PortfolioPage() {
  return (
    <Page title="نمونه‌کارها" intro="چند پروژه‌ای که انجام داده‌ایم.">
      <Rows items={items} />
    </Page>
  );
}
