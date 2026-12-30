import type { Metadata } from "next";
import { Page, Rows } from "@/src/components/Page";

export const metadata: Metadata = { title: "محصولات" };

const items: [string, string][] = [
  ["محصول اول", "کاربرد و ویژگی اصلی آن."],
  ["محصول دوم", "کاربرد و ویژگی اصلی آن."],
  ["محصول سوم", "کاربرد و ویژگی اصلی آن."],
];

export default function ProductsPage() {
  return (
    <Page title="محصولات" intro="محصولات ما در یک نگاه.">
      <Rows items={items} />
    </Page>
  );
}
