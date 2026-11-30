export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="border-b border-rule pb-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h1 className="display text-[clamp(56px,10vw,120px)]">{title}</h1>
        {intro && <p className="max-w-[320px] text-[14.5px] leading-[1.55] text-body">{intro}</p>}
      </div>
    </header>
  );
}
