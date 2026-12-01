// A small drawing for the Restaurant Reservation card (the live site only shows a
// login page to visitors, so a screenshot would say little). It shows the idea:
// a party of 3 arrives, and the smallest free table that fits (the 4-seater) lights up.

const tables = [
  { seats: 2, taken: true },
  { seats: 4, pick: true },
  { seats: 6 },
  { seats: 2 },
  { seats: 4, taken: true },
  { seats: 8 },
]

export default function TableArt() {
  return (
    <div aria-hidden className="rounded-xl border border-line bg-paper p-3 shadow-card">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-muted">
        <span>Party of 3</span>
        <span className="text-accent">Table for 4</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {tables.map((t, i) => (
          <div
            key={i}
            className={`grid h-9 place-items-center rounded-md border text-[10px] font-semibold ${
              t.pick
                ? 'border-transparent bg-lime text-on-lime'
                : t.taken
                  ? 'border-line bg-line/60 text-muted line-through'
                  : 'border-line bg-surface text-ink-2'
            }`}
          >
            {t.seats}
          </div>
        ))}
      </div>
    </div>
  )
}
