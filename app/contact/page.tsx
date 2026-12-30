import type { Metadata } from "next";
import { Page } from "@/src/components/Page";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "تماس" };

export default function ContactPage() {
  return (
    <Page title="تماس با ما" intro="پیامتان را بنویسید.">
      <ContactForm />
    </Page>
  );
}
