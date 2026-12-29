'use client'

import { useState } from 'react'
import { STATUS_COLOR, STATUS_LABEL, searchPlaces, selectionInfo, type Selection } from './map-places'
import { SURVEY_HTML, THREATS_HTML } from './map-panel-content'
import { useLakeMap } from './useLakeMap'

type Tab = 'survey' | 'place' | 'threats'

const TABS: { id: Tab; label: string }[] = [
  { id: 'survey', label: 'Survey data' },
  { id: 'place', label: 'Selected place' },
  { id: 'threats', label: 'Threats' },
]

const TAG_LABEL: Record<string, [string, string]> = {
  mts: ['Spawning tributary', 'mts'],
  mtw: ['Concern', 'mtw'],
  mtd: ['Survey site', 'mtd'],
}

const sameSelection = (a: Selection | null, b: Selection | null) => a?.kind === b?.kind && a?.id === b?.id

export function MapExplorer() {
  const [tab, setTab] = useState<Tab>('survey')
  const [query, setQuery] = useState('')
  const [legendOpen, setLegendOpen] = useState(false)
  const results = searchPlaces(query)

  const { mapEl, selection, select, mapFailed, approximate } = useLakeMap({
    onSelect: (s) => {
      setTab('place')
      setQuery('')
      const url = new URL(window.location.href)
      url.search = s.kind === 'creek' ? `?creek=${s.id}` : ''
      window.history.replaceState(null, '', url)
    },
  })
  const selected = selectionInfo(selection)

  return (
    <div id="main" role="main" className="map-page">
      <div className="map-body">
        <div className="map-wrap hm-root">
          <div ref={mapEl} className="hm-map" role="region" aria-label="Map of Clear Lake and its spawning creeks. Use Tab to move between creek markers and Enter to open one, or search by name." />
          {mapFailed && (
            <div className="hm-failed" role="alert">
              The map could not load. Every creek is still listed in the <a href="/creeks">creek guide</a>.
            </div>
          )}
          <div className="hm-legend">
            <button type="button" className="hm-legend-btn" aria-expanded={legendOpen} onClick={() => setLegendOpen((o) => !o)}>
              Legend
            </button>
            {legendOpen && (
              <div className="hm-legend-panel">
                {(Object.keys(STATUS_LABEL) as (keyof typeof STATUS_LABEL)[]).map((s) => (
                  <div className="hm-legend-row" key={s}>
                    <span className="hm-swatch" style={{ background: STATUS_COLOR[s] }} />
                    {STATUS_LABEL[s]}
                  </div>
                ))}
                <div className="hm-legend-row"><span className="hm-town hm-town-static" />Town</div>
                <div className="hm-legend-row"><span className="hm-gauge hm-gauge-static" />USGS lake gauge</div>
                <p>Status comes from the site&apos;s creek guide. Tap a creek or marker for details.</p>
              </div>
            )}
          </div>
        </div>

        <div className="mpanel">
          <div className="mtabs" role="tablist" aria-label="Map information">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" id={`mtab-${t.id}`} aria-selected={tab === t.id} aria-controls={`mpane-${t.id}`} className={`mtab${tab === t.id ? ' on' : ''}`} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="hm-search">
            <label className="sr-only" htmlFor="creekSearch">Search creeks, lakes and towns</label>
            <input
              id="creekSearch"
              type="search"
              placeholder="Search creeks, lakes, towns…"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) { e.preventDefault(); select(results[0].selection) }
                if (e.key === 'Escape') setQuery('')
              }}
            />
            {query.trim() && (
              <div className="hm-results">
                {results.length ? results.map((r) => (
                  <button key={r.key} type="button" className={`hm-result${sameSelection(r.selection, selection) ? ' on' : ''}`} onClick={() => select(r.selection)}>
                    <span>{r.name}</span><small>{r.hint}</small>
                  </button>
                )) : <p className="hm-noresult" role="status">No match for &ldquo;{query.trim()}&rdquo;.</p>}
              </div>
            )}
          </div>

          <div className="mpane" role="tabpanel" id="mpane-survey" aria-labelledby="mtab-survey" hidden={tab !== 'survey'} dangerouslySetInnerHTML={{ __html: SURVEY_HTML }} />

          <div className="mpane" role="tabpanel" id="mpane-place" aria-labelledby="mtab-place" hidden={tab !== 'place'}>
            {selected ? (
              <>
                <div className="mcard">
                  <h3>{selected.info.t}</h3>
                  {(selected.info.tags ?? []).map((t) => TAG_LABEL[t] && <span key={t} className={`mtag ${TAG_LABEL[t][1]}`}>{TAG_LABEL[t][0]}</span>)}
                  <p className="hm-body">{selected.info.b}</p>
                  {approximate && <p className="hm-note">USGS has no named line for this waterway, so its marker position is approximate.</p>}
                  <div className="hm-links">
                    {selected.href && <a href={selected.href} className="march-link march-primary">View full creek profile →</a>}
                    {selected.archive && <a href={`/archive?q=${encodeURIComponent(selected.archive)}`} className="march-link">Related reports in the archive</a>}
                  </div>
                </div>
                {!!selected.info.s?.length && (
                  <div className="mcard">
                    <h3>Key data</h3>
                    {selected.info.s.map((r) => (
                      <div className="mdr" key={r.l}><span className="mdl">{r.l}</span><span className={`mdv ${r.c ?? ''}`}>{r.v}</span></div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="mph">Pick a creek, lake or town on the map to see its details here.</p>
            )}
          </div>

          <div className="mpane" role="tabpanel" id="mpane-threats" aria-labelledby="mtab-threats" hidden={tab !== 'threats'} dangerouslySetInnerHTML={{ __html: THREATS_HTML }} />

          <div className="msrc">
            <a href="https://www.usgs.gov/centers/california-water-science-center" target="_blank" rel="noopener noreferrer">USGS CAWSC</a> · <a href="https://pubs.usgs.gov/publication/ofr20251018" target="_blank" rel="noopener noreferrer">OFR 2025-1018</a> · <a href="https://www.lakecountyca.gov/1450/Clear-Lake-Hitch" target="_blank" rel="noopener noreferrer">Lake Co. WPD</a> · Creek lines: USGS NHD
          </div>
        </div>
      </div>
    </div>
  )
}
