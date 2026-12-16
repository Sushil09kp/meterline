import { useState } from 'react'
import type { ExtractedLine } from '../extract'

type AIInputProps = {
  onExtract: (lines: ExtractedLine[]) => void
}

export function AIInput({ onExtract }: AIInputProps) {
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleAnalyze() {
    if (!description.trim()) {
      setError('Please describe your AI workload first.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: description }),
      })

      const data: unknown = await response.json()

      if (!response.ok) {
        const message =
          typeof data === 'object' &&
          data !== null &&
          'message' in data &&
          typeof data.message === 'string'
            ? data.message
            : 'AI extraction failed. Please use the manual form.'

        throw new Error(message)
      }

      if (
        typeof data !== 'object' ||
        data === null ||
        !('workloads' in data)
      ) {
        throw new Error('The AI response was not valid.')
      }

      const extracted = (
        await import('../extract')
      ).cleanExtraction(data)

      if (extracted.length === 0) {
        throw new Error('No usable workloads were found. Please try again.')
      }

      onExtract(extracted)
      setDescription('')
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please use the manual form.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mb-8 rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">
        Describe your AI workload
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Describe your current AI usage in plain English.
        Meterline will turn it into editable workload inputs.
      </p>

      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        maxLength={1500}
        rows={5}
        placeholder="Example: We use GPT for customer support, with around 50,000 requests per month..."
        className="mt-4 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        disabled={loading}
      />

      <p className="mt-1 text-right text-xs text-slate-400">
        {description.length}/1500 characters
      </p>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleAnalyze}
        disabled={loading || !description.trim()}
        className="mt-4 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Analyze workload'}
      </button>

      <p className="mt-3 text-xs text-slate-500">
        AI-generated values are estimates. Review them before using the results.
      </p>
    </section>
  )
}