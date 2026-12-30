import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "خدمات" };

const items: [string, string][] = [
  ["مشاوره", "بررسی نیاز و پیشنهاد راه‌حل."],
  ["طراحی و اجرا", "ساخت راه‌حل از ایده تا تحویل."],
  ["پشتیبانی", "رفع اشکال و به‌روزرسانی پس از تحویل."],
];

export default function ServicesPage() {
  return (
    <Page title="خدمات" intro="کارهایی که برایتان انجام می‌دهیم.">
      <Rows items={items} />
    </Page>
  );
}
