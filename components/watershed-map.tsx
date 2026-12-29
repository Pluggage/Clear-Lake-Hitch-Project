"use client"

import "leaflet/dist/leaflet.css"
import "@/app/map/lake-map.css"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { MAP_CREEKS, STATUS_COLOR, STATUS_LABEL, selectionInfo } from "@/app/map/map-places"
import { useLakeMap } from "@/app/map/useLakeMap"

const PRIORITY_CREEKS = MAP_CREEKS.filter((c) => c.priority)

/** The interactive lake map with a details panel, sized for the homepage. */
export default function WatershedMap() {
  const { mapEl, selection, select, clear, mapFailed, approximate } = useLakeMap({ embedded: true })
  const selected = selectionInfo(selection)
  const creek = selection?.kind === "creek" ? MAP_CREEKS.find((c) => c.id === selection.id) : undefined

  return (
    <div className="grid md:grid-cols-[minmax(0,1fr)_320px] md:h-full">
      <div className="hm-root relative isolate h-[380px] md:h-full">
        <div
          ref={mapEl}
          className="hm-map"
          role="region"
          aria-label="Map of Clear Lake and its spawning creeks. Use Tab to move between markers and Enter to open one, or pick a creek from the list."
        />
        {mapFailed && (
          <div className="hm-failed" role="alert">
            The map could not load. Every creek is still listed in the <a href="/creeks">creek guide</a>.
          </div>
        )}
      </div>

      <div className="p-5 border-t md:border-t-0 md:border-l border-[var(--border-color)] md:overflow-y-auto" aria-live="polite">
        {selected ? (
          <>
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--lake)] hover:underline mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Priority creeks
            </button>
            <h3 className="text-base font-bold text-[var(--text)] mb-1">{selected.info.t}</h3>
            {creek && (
              <p className="flex items-center gap-1.5 text-xs text-[var(--muted-color)] mb-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: STATUS_COLOR[creek.status] }} aria-hidden="true" />
                {STATUS_LABEL[creek.status]}
              </p>
            )}
            <p className="text-sm text-[var(--muted-color)] leading-relaxed">{selected.info.b}</p>
            {approximate && (
              <p className="text-xs text-[var(--amber-text)] mt-2">
                USGS has no named line for this waterway, so its marker position is approximate.
              </p>
            )}
            {!!selected.info.s?.length && (
              <dl className="mt-4 text-sm">
                {selected.info.s.map((r) => (
                  <div key={r.l} className="flex justify-between gap-4 py-1.5 border-t border-[var(--border-color)]">
                    <dt className="text-[var(--muted-color)]">{r.l}</dt>
                    <dd className="font-semibold text-[var(--text)] text-right">{r.v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {selected.href && (
              <Link
                href={selected.href}
                className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-[var(--lake)] hover:underline"
              >
                View full creek profile <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </>
        ) : (
          <>
            <h3 className="text-base font-bold text-[var(--text)] mb-1">Priority creeks</h3>
            <p className="text-sm text-[var(--muted-color)] mb-3">Pick one here, or tap anything on the map.</p>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-3">
              {PRIORITY_CREEKS.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => select({ kind: "creek", id: c.id })}
                    className="flex items-center gap-2 w-full py-2 text-left text-sm font-medium text-[var(--text)] hover:text-[var(--lake)] cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: STATUS_COLOR[c.status] }} aria-hidden="true" />
                    {c.name}
                    <span className="sr-only">: {STATUS_LABEL[c.status]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
