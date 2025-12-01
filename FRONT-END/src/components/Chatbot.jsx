import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { Sparkles, Languages, MessageSquare, Trash2 } from 'lucide-react'
import clsx from 'classnames'
import LoadingSpinner from './LoadingSpinner'
import { TRANSLATE_TEXT, SUMMARIZE_TEXT } from '../services/graphql'

const languages = [
  { label: 'French', value: 'fr' },
  { label: 'Spanish', value: 'es' },
  { label: 'German', value: 'de' },
  { label: 'Italian', value: 'it' },
]

const Chatbot = () => {
  const [mode, setMode] = useState('translate')
  const [input, setInput] = useState('')
  const [targetLang, setTargetLang] = useState('fr')
  const [history, setHistory] = useState([])

  const [translateText, { loading: translateLoading }] = useMutation(TRANSLATE_TEXT)
  const [summarizeText, { loading: summarizeLoading }] = useMutation(SUMMARIZE_TEXT)

  const loading = translateLoading || summarizeLoading

  const handleSubmit = async () => {
    if (!input.trim()) {
      return
    }

    try {
      if (mode === 'translate') {
        const { data } = await translateText({
          variables: {
            input: {
              text: input,
              targetLang: targetLang,
            },
          },
        })
        const result = data.translateText
        setHistory((prev) => [
          {
            id: crypto.randomUUID(),
            mode,
            prompt: result.input,
            result: result.translated,
            meta: `→ ${languages.find((l) => l.value === targetLang)?.label || targetLang}`,
          },
          ...prev,
        ])
      } else {
        const { data } = await summarizeText({
          variables: {
            input: {
              text: input,
            },
          },
        })
        const result = data.summarizeText
        setHistory((prev) => [
          {
            id: crypto.randomUUID(),
            mode,
            prompt: result.input,
            result: result.summary,
          },
          ...prev,
        ])
      }
      setInput('')
    } catch (error) {
      console.error('Chatbot error', error)
      setHistory((prev) => [
        {
          id: crypto.randomUUID(),
          mode,
          prompt: input,
          result: `Error: ${error.message || 'Failed to process request'}`,
        },
        ...prev,
      ])
    }
  }

  const handleClear = () => setHistory([])

  return (
    <section className="rounded-3xl bg-white p-6 shadow-card">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-500">AI Assistant</p>
          <h2 className="text-2xl font-semibold text-neutral-900">Translate & Summarize</h2>
        </div>
        <div className="flex gap-2">
          {['translate', 'summarize'].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={clsx(
                'inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition',
                mode === option
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50',
              )}
            >
              {option === 'translate' ? <Languages className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
              {option === 'translate' ? 'Translate' : 'Summarize'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          {mode === 'translate' && (
              <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Target language
                <select
                  value={targetLang}
                  onChange={(event) => setTargetLang(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-neutral-200 px-3 py-2 text-sm"
                >
                  {languages.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </label>
          )}

          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={6}
            placeholder={mode === 'translate' ? 'Enter text to translate...' : 'Paste long text to summarize...'}
            className="rounded-3xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700 focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-6 py-2 text-sm font-semibold text-white shadow-card shadow-primary-600/30 hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mode === 'translate' ? 'Translate' : 'Summarize'}
              <MessageSquare className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 px-6 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-50"
            >
              <Trash2 className="h-4 w-4" />
              Clear chat
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-neutral-100 bg-neutral-50 p-4">
          <h3 className="text-sm font-semibold text-neutral-600">Chat history</h3>
          <div className="mt-4 flex h-72 flex-col gap-3 overflow-y-auto">
            {loading && <LoadingSpinner label="Thinking..." />}
            {!history.length && !loading && (
              <p className="text-sm text-neutral-400">No conversations yet. Ask the AI something!</p>
            )}
            {history.map((entry) => (
              <div key={entry.id} className="rounded-2xl bg-white p-3 text-sm shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-500">
                  {entry.mode === 'translate' ? 'Translation' : 'Summary'} {entry.meta && `• ${entry.meta}`}
                </p>
                <p className="mt-2 text-neutral-500">{entry.prompt}</p>
                <div className="mt-2 rounded-2xl bg-primary-50 px-3 py-2 text-primary-900">{entry.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Chatbot
