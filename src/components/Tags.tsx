// The small lime pills that list tools (React, Node.js...).
// "className" adds spacing from outside; by default there's a small gap above.
export default function Tags({ tags, label, className = 'mt-3' }: { tags: string[]; label: string; className?: string }) {
  if (tags.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {tags.map((t) => (
        <li key={t} className="rounded-full bg-lime/25 px-3 py-1 text-xs font-medium text-accent dark:bg-lime/10">
          {t}
        </li>
      ))}
    </ul>
  )
}
