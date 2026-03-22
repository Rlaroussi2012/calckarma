'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import Link from 'next/link'
import { calculators } from '@/data/calculators'

type SearchResult = { slug: string; title: string; category: string; intro: string }

export function SearchBar({ autoFocus = false }: { autoFocus?: boolean }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const search = useCallback((q: string) => {
    if (!q.trim()) { setResults([]); return }
    const lower = q.toLowerCase()
    const found = calculators.filter(
      (c) =>
        c.title.toLowerCase().includes(lower) ||
        c.keywords.some((k) => k.toLowerCase().includes(lower)) ||
        c.category.includes(lower) ||
        c.intro.toLowerCase().includes(lower)
    ).slice(0, 8)
    setResults(found)
  }, [])

  useEffect(() => {
    search(query)
    setOpen(query.length > 0)
  }, [query, search])

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Keyboard: escape closes
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { setOpen(false); setQuery('') }
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl">
      <div className="relative">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search calculators..."
          autoFocus={autoFocus}
          aria-label="Search calculators"
          className="w-full pl-10 pr-4 py-3 bg-white border border-ink-200 rounded-xl text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-card transition-shadow hover:shadow-card-hover"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setOpen(false) }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-ink-200 rounded-xl shadow-card-hover z-50 overflow-hidden">
          {results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-ink-500">No calculators found for "{query}"</div>
          ) : (
            <ul role="listbox">
              {results.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/${r.slug}`}
                    onClick={() => { setOpen(false); setQuery('') }}
                    className="flex flex-col px-4 py-3 hover:bg-green-50/40 transition-colors border-b border-ink-100 last:border-0"
                  >
                    <span className="text-sm font-medium text-ink-900">{r.title}</span>
                    <span className="text-xs text-ink-500 mt-0.5 line-clamp-1">{r.intro}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
