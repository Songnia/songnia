export default function ProjectVisual({
  name,
  category,
  image,
  className = '',
}: {
  name: string
  category?: string
  image?: string
  className?: string
}) {
  if (image) {
    return (
      <img
        src={image}
        alt={`${name} — ${category ?? 'product preview'}`}
        className={`w-full h-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`relative w-full h-full flex items-end justify-start overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(0,174,239,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(0,174,239,0.12), transparent 45%)',
        }}
      />
      <div className="relative p-8 lg:p-10">
        <p className="font-display text-3xl lg:text-5xl font-black text-white leading-none tracking-tight">
          {name.toUpperCase()}
        </p>
        {category && (
          <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-electric-blue uppercase">
            {category}
          </p>
        )}
      </div>
    </div>
  )
}