type ReviewNotesProps = {
  notes: string[]
  onDismiss: () => void
}

export function ReviewNotes({ notes, onDismiss }: ReviewNotesProps) {
  if (notes.length === 0) return null

  return (
    <section
      aria-label="AI estimates to review"
      className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-5"
    >
      <h2 className="text-lg font-bold text-amber-900">
        Please check these AI estimates
      </h2>

      <p className="mt-1 text-sm text-amber-900">
        The AI guessed some values. Edit them in Your Workloads below.
      </p>

      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-amber-900">
        {notes.map((note, index) => (
          <li key={`${index}-${note}`}>{note}</li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onDismiss}
        className="mt-4 rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
      >
        I have checked them
      </button>
    </section>
  )
}