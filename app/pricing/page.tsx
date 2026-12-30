import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "قیمت‌ها" };

const items: [string, string][] = [
  ["پایه", "قیمت را وارد کنید. مناسب شروع کار."],
  ["حرفه‌ای", "قیمت را وارد کنید. مناسب تیم‌های در حال رشد."],
  ["سازمانی", "قیمت توافقی، متناسب با نیاز شما."],
];

export default function PricingPage() {
  return (
    <Page title="قیمت‌ها" intro="طرح مناسب خودتان را انتخاب کنید.">
      <Rows items={items} />
    </Page>
  );
}
