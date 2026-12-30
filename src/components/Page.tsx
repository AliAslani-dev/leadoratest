export function Page({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <>
      <h1 className="text-4xl font-extrabold leading-snug">{title}</h1>
      <p className="mt-3 max-w-xl text-lg">{intro}</p>
      <div className="mt-10">{children}</div>
    </>
  );
}

export function Rows({ items }: { items: [string, string][] }) {
  return (
    <dl className="border-t border-line">
      {items.map(([name, text]) => (
        <div key={name} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[12rem_1fr]">
          <dt className="font-bold text-accent">{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
