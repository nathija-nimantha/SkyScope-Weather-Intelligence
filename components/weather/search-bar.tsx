"use client"

import { useEffect, useId, useRef, useState } from "react"
import { LoaderCircle, LocateFixed, MapPin, Search } from "lucide-react"
import type { SearchResult } from "@/lib/weather-types"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  onSearch: (query: string, label?: string) => void
  onLocate: () => void
  locating: boolean
  busy: boolean
}

export function SearchBar({ onSearch, onLocate, locating, busy }: SearchBarProps) {
  const [value, setValue] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const listId = useId()
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Debounced autocomplete through the server proxy
  useEffect(() => {
    const q = value.trim()
    if (q.length < 2) {
      setResults([])
      return
    }
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
        if (!res.ok) return
        const data: SearchResult[] = await res.json()
        setResults(Array.isArray(data) ? data.slice(0, 6) : [])
        setActive(-1)
      } catch {
        // aborted or offline — ignore
      }
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [value])

  // Close on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    return () => document.removeEventListener("mousedown", onDown)
  }, [])

  const choose = (r: SearchResult) => {
    onSearch(`id:${r.id}`, r.name)
    setValue("")
    setResults([])
    setOpen(false)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (active >= 0 && results[active]) return choose(results[active])
    const q = value.trim()
    if (!q) return
    onSearch(q)
    setValue("")
    setResults([])
    setOpen(false)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || results.length === 0) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((i) => (i + 1) % results.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1))
    } else if (e.key === "Escape") {
      setOpen(false)
    }
  }

  const showList = open && results.length > 0

  return (
    <div ref={wrapperRef} className="relative flex w-full items-center gap-2">
      <form onSubmit={submit} role="search" className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 z-10 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search for a city"
          aria-label="Search for a city"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          maxLength={100}
          autoComplete="off"
          spellCheck={false}
          className="glass h-11 w-full rounded-full pl-11 pr-10 text-sm text-white placeholder:text-white/50 outline-none transition focus-visible:ring-2 focus-visible:ring-white/50"
        />
        {busy && (
          <LoaderCircle className="absolute right-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 animate-spin text-white/70" aria-hidden />
        )}

        {showList && (
          <ul
            id={listId}
            role="listbox"
            className="glass absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl p-1.5 !bg-slate-900/80"
          >
            {results.map((r, i) => (
              <li
                key={r.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(r)}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                  i === active ? "bg-white/15" : "hover:bg-white/10",
                )}
              >
                <MapPin className="h-4 w-4 shrink-0 text-white/60" aria-hidden />
                <span className="truncate">
                  <span className="font-medium text-white">{r.name}</span>
                  <span className="text-white/60">
                    {r.region ? `, ${r.region}` : ""} · {r.country}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </form>

      <button
        type="button"
        onClick={onLocate}
        disabled={locating}
        aria-label="Use my current location"
        title="Use my current location"
        className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 disabled:opacity-60"
      >
        {locating ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
      </button>
    </div>
  )
}
