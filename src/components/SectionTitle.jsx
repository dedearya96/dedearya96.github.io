function SectionTitle({ eyebrow, title, description, aside }) {
  return (
    <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--accent-text-strong)]">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-[color:var(--text-1)] md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl leading-7 text-[color:var(--text-3)]">
            {description}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}

export default SectionTitle;
