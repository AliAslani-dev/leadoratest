import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "تیم" };

const items: [string, string][] = [
  ["مدیرعامل", "نام و معرفی کوتاه."],
  ["مدیر فنی", "نام و معرفی کوتاه."],
  ["طراح", "نام و معرفی کوتاه."],
];

export default function TeamPage() {
  return (
    <Page title="تیم" intro="آدم‌های پشت کار.">
      <Rows items={items} />
    </Page>
  );
}
