import Link from "next/link";
import { Page } from "@/src/components/Page";

export default function Home() {
  return (
    <Page title="کار شما را ساده‌تر می‌کنیم" intro="در یک یا دو جمله بنویسید شرکت چه کاری برای چه کسانی انجام می‌دهد.">
      <div className="flex flex-wrap gap-3">
        <Link href="/contact" className="rounded-lg bg-accent px-6 py-2.5 font-bold text-on-accent">تماس با ما</Link>
        <Link href="/services" className="rounded-lg border border-line px-6 py-2.5">دیدن خدمات</Link>
      </div>
    </Page>
  );
}
