"use client";

const field = "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2";

export default function ContactForm() {
  function send(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`پیام از ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message")));
    // ایمیل خودتان را جایگزین کنید
    window.location.href = `mailto:info@example.com?subject=${subject}&body=${body}`;
  }
  return (
    <form onSubmit={send} className="flex max-w-md flex-col gap-4">
      <label>نام<input name="name" required className={field} /></label>
      <label>پیام<textarea name="message" required rows={5} className={field} /></label>
      <button className="rounded-lg bg-accent px-6 py-2.5 font-bold text-on-accent">باز کردن در ایمیل</button>
    </form>
  );
}
