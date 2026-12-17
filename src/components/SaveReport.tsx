import { useState } from 'react'
import { toSavedLine, type FormLine } from '../form'

type Props = {
  lines: FormLine[]
}

export function SaveReport({ lines }: Props) {
  const [link, setLink] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)
  const [consent, setConsent] = useState(false)

  const canSave = lines.length > 0 && lines.length <= 10 && consent

  async function save() {
    if (!canSave) return

    setSaving(true)
    setError('')
    setCopied(false)

    try {
      const response = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines: lines.map(toSavedLine) }),
      })
      const data: unknown = await response.json()
      const body = data as { ok?: boolean; id?: string; message?: string }

      if (!response.ok || !body.ok || !body.id) {
        throw new Error(body.message ?? 'The report could not be saved.')
      }

      setLink(`${window.location.origin}/r/${body.id}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The report could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      setError('Copying did not work. Please select the link and copy it.')
    }
  }

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold">Save and share this report</h2>
      <p className="mt-1 text-sm text-slate-600">
        Your report will have a public link. Anyone with the link can view your model names, workload volumes and estimated savings. Do not include confidential information.
      </p>

      {lines.length === 0 && (
        <p className="mt-3 text-sm text-amber-700">Add at least one workload before saving.</p>
      )}

      {lines.length > 10 && (
        <p className="mt-3 text-sm text-amber-700">A report can contain at most 10 workloads.</p>
      )}

      {link ? (
        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-700" htmlFor="share-link">
            Your link
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="share-link"
              readOnly
              value={link}
              onFocus={(event) => event.target.select()}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={copy}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
          <a className="mt-3 inline-block text-sm font-semibold text-blue-700 underline" href={link} target="_blank" rel="noreferrer">
            Open the public page
          </a>
        </div>
      ) : (
        <>
          <label className="mt-4 flex items-start gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1"
            />
            <span>I understand this report will be publicly accessible to anyone with its link.</span>
          </label>

          <button
            type="button"
            onClick={save}
            disabled={saving || !canSave}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save and get a share link'}
          </button>
        </>
      )}

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  )
}