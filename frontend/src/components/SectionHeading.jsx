
export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : "text-left"}`}>

      {eyebrow && (
        <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-orange-500">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
          {description}
        </p>
      )}

    </div>
  );
}
