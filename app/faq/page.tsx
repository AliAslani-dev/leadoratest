import type { Metadata } from "next";
import { Page } from "@/src/components/Page";

export const metadata: Metadata = { title: "سؤالات متداول" };

const faqs = [
  ["چطور سفارش بدهم؟", "از صفحه تماس پیام بفرستید."],
  ["تحویل چقدر طول می‌کشد؟", "زمان معمول تحویل را اینجا بنویسید."],
  ["پشتیبانی دارید؟", "شرایط پشتیبانی را اینجا بنویسید."],
];

export default function FaqPage() {
  return (
    <Page title="سؤالات متداول" intro="پاسخ پرسش‌های پرتکرار.">
      {faqs.map(([q, a]) => (
        <details key={q} className="border-b border-line py-4">
          <summary className="cursor-pointer font-bold">{q}</summary>
          <p className="mt-2">{a}</p>
        </details>
      ))}
    </Page>
  );
}
