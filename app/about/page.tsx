import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "درباره ما" };

const items: [string, string][] = [
  ["شروع کار", "بنویسید شرکت کی و چرا شروع شد."],
  ["مأموریت", "مشکلی که حل می‌کنید."],
  ["ارزش‌ها", "شفافیت، کیفیت و احترام به وقت مشتری."],
];

export default function AboutPage() {
  return (
    <Page title="درباره ما" intro="داستان و ارزش‌های ما.">
      <Rows items={items} />
    </Page>
  );
}
