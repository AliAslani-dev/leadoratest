import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "وبلاگ" };

const items: [string, string][] = [
  ["نوشته اول", "خلاصه کوتاه نوشته."],
  ["نوشته دوم", "خلاصه کوتاه نوشته."],
  ["نوشته سوم", "خلاصه کوتاه نوشته."],
];

export default function BlogPage() {
  return (
    <Page title="وبلاگ" intro="نوشته‌ها و خبرهای تازه.">
      <Rows items={items} />
    </Page>
  );
}
