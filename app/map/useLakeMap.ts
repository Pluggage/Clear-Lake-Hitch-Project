'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { LayerGroup, Map as LeafletMap, Marker, Polygon, Polyline } from 'leaflet'
import {
  ARM_LABELS, CITIES, CITY_POINTS, CROWDED_LABELS, GAUGE_POINT, LABEL_SIDE, MAP_CREEKS, STATUS_COLOR, STATUS_LABEL, ZONES,
  type Selection,
} from './map-places'

type Hydro = {
  lakes: Record<string, [number, number][][]>
  creeks: Record<string, { lines: [number, number][][]; mouth: [number, number]; approximate?: boolean }>
}

const TOPO_TILES = 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}'
const CREEK_LABEL_ZOOM = 12
const CROWDED_LABEL_ZOOM = 11.5
const COMPACT_WIDTH = 600
const LAKE_COLOR = '#2563a8'
const HOME_PADDING = { padding: [28, 28] as [number, number] }

// Lets keyboard users open a focused marker with Enter or Space.
function openOnKey(marker: Marker, open: () => void) {
  // The element only exists once the marker is on the map.
  marker.on('add', () => {
    marker.getElement()?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        open()
      }
    })
  })
}

/**
 * The Leaflet map of Clear Lake and its creeks, shared by the full map page and
 * the homepage. Attach `mapEl` to an element inside a `.hm-root` container.
 */
export function useLakeMap({ embedded = false, onSelect }: { embedded?: boolean; onSelect?: (s: Selection) => void } = {}) {
  const mapEl = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const homeBounds = useRef<import('leaflet').LatLngBounds | null>(null)
  const lineLayers = useRef<Record<string, Polyline>>({})
  const markers = useRef<Record<string, Marker>>({})
  const lakeLayers = useRef<Record<string, Polygon>>({})
  const selectRef = useRef<(s: Selection, fly?: boolean) => void>(() => {})
  const onSelectRef = useRef(onSelect)
  const previous = useRef<Selection | null>(null)
  const approximateIds = useRef(new Set<string>())

  const [selection, setSelection] = useState<Selection | null>(null)
  const [mapFailed, setMapFailed] = useState(false)
  onSelectRef.current = onSelect

  const highlight = useCallback((s: Selection | null, on: boolean) => {
    if (!s) return
    const key = `${s.kind}-${s.id}`
    markers.current[key]?.getElement()?.classList.toggle('is-selected', on)
    if (s.kind === 'creek') {
      const base = MAP_CREEKS.find((c) => c.id === s.id)
      lineLayers.current[s.id]?.setStyle({ weight: on ? 5 : base?.priority ? 3.5 : 2.5, opacity: on ? 1 : 0.9 })
    }
    if (s.kind === 'zone') lakeLayers.current[s.id]?.setStyle({ weight: on ? 3 : 1.5, fillOpacity: on ? 0.4 : 0.22 })
  }, [])

  const select = useCallback((s: Selection, fly = true) => {
    const map = mapRef.current
    highlight(previous.current, false)
    highlight(s, true)
    previous.current = s
    setSelection(s)
    onSelectRef.current?.(s)
    if (!map || !fly) return
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (s.kind === 'creek') {
      const line = lineLayers.current[s.id]
      if (line) {
        map.fitBounds(line.getBounds(), { padding: [40, 40], maxZoom: 14, animate })
        return
      }
    }
    if (s.kind === 'zone' && s.id === 'lake' && homeBounds.current) {
      map.fitBounds(homeBounds.current, { animate })
      return
    }
    const target = markers.current[`${s.kind}-${s.id}`]?.getLatLng() ?? lakeLayers.current[s.id]?.getBounds().getCenter()
    if (target) map.setView(target, Math.max(map.getZoom(), 13), { animate })
  }, [highlight])
  selectRef.current = select

  /** Clears the selection and returns to the whole-lake view. */
  const clear = useCallback(() => {
    highlight(previous.current, false)
    previous.current = null
    setSelection(null)
    if (homeBounds.current) {
      mapRef.current?.fitBounds(homeBounds.current, {
        ...HOME_PADDING,
        animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      })
    }
  }, [highlight])

  useEffect(() => {
    let cancelled = false
    let map: LeafletMap | undefined

    ;(async () => {
      try {
        const [leaflet, response] = await Promise.all([import('leaflet'), fetch('/map-data/hydro.json')])
        if (!response.ok) throw new Error('map data unavailable')
        const hydro: Hydro = await response.json()
        if (cancelled || !mapEl.current) return
        const L = leaflet.default

        map = L.map(mapEl.current, {
          zoomControl: false,
          attributionControl: true,
          zoomSnap: 0.5,
          // Embedded in a longer page, the map must not swallow page scrolling:
          // no wheel zoom, and one-finger swipes stay with the page (pinch still zooms).
          scrollWheelZoom: !embedded,
          dragging: !embedded || !window.matchMedia('(pointer: coarse)').matches,
        })
        mapRef.current = map
        map.attributionControl.setPrefix(false)
        L.control.zoom({ position: 'bottomleft' }).addTo(map)
        L.tileLayer(TOPO_TILES, {
          maxNativeZoom: 16,
          maxZoom: 17,
          attribution: 'Base map and water data: <a href="https://www.usgs.gov/programs/national-geospatial-program/national-map">USGS The National Map</a>',
        }).addTo(map)

        const lakePane = map.createPane('lakes')
        lakePane.style.zIndex = '350'
        const lakes = L.layerGroup().addTo(map)
        const creekLayer: LayerGroup = L.layerGroup().addTo(map)
        for (const [id, rings] of Object.entries(hydro.lakes)) {
          const polygon = L.polygon(rings, { pane: 'lakes', color: LAKE_COLOR, weight: 1.5, fillColor: LAKE_COLOR, fillOpacity: 0.22 })
          polygon.on('click', () => selectRef.current({ kind: 'zone', id }, false))
          polygon.addTo(lakes)
          lakeLayers.current[id] = polygon
        }

        for (const creek of MAP_CREEKS) {
          const data = hydro.creeks[creek.id]
          if (!data) continue
          if (data.approximate) approximateIds.current.add(creek.id)
          const color = STATUS_COLOR[creek.status]
          const open = () => selectRef.current({ kind: 'creek', id: creek.id })
          if (data.lines.length) {
            lineLayers.current[creek.id] = L.polyline(data.lines, { color, weight: creek.priority ? 3.5 : 2.5, opacity: 0.9, interactive: false }).addTo(creekLayer)
            // A wide invisible line makes the thin creek easy to click or tap.
            L.polyline(data.lines, { color, weight: 16, opacity: 0 }).on('click', open).addTo(creekLayer)
          }
          const marker = L.marker(data.mouth, {
            icon: L.divIcon({
              className: 'hm-pin',
              html: `<span class="hm-dot${creek.priority ? ' hm-dot-lg' : ''}" style="background:${color}"></span>`,
              iconSize: [32, 32],
            }),
            title: `${creek.name}: ${STATUS_LABEL[creek.status]}`,
            alt: creek.name,
            riseOnHover: true,
            zIndexOffset: creek.priority ? 500 : 0,
          })
          marker.on('click', open)
          marker.bindTooltip(creek.name.replace(' Creek', ''), {
            permanent: true,
            direction: LABEL_SIDE[creek.id] ?? 'right',
            offset: [0, 0],
            className: `hm-label${creek.priority ? '' : ' hm-minor'}${CROWDED_LABELS.has(creek.id) ? ' hm-crowded' : ''}`,
          })
          openOnKey(marker, open)
          marker.addTo(creekLayer)
          markers.current[`creek-${creek.id}`] = marker
        }

        for (const [id, at] of Object.entries(CITY_POINTS)) {
          const marker = L.marker(at, {
            icon: L.divIcon({ className: 'hm-pin', html: '<span class="hm-town"></span>', iconSize: [28, 28] }),
            title: CITIES[id].t,
            alt: CITIES[id].t,
          })
          const open = () => selectRef.current({ kind: 'city', id })
          marker.on('click', open)
          marker.bindTooltip(CITIES[id].t.split(/[:,]/)[0], { permanent: true, direction: 'right', className: 'hm-label hm-town-label hm-minor' })
          openOnKey(marker, open)
          marker.addTo(map)
          markers.current[`city-${id}`] = marker
        }

        const gauge = L.marker(GAUGE_POINT, {
          icon: L.divIcon({ className: 'hm-pin', html: '<span class="hm-gauge"></span>', iconSize: [28, 28] }),
          title: ZONES.usgs.t,
          alt: ZONES.usgs.t,
        })
        const openGauge = () => selectRef.current({ kind: 'zone', id: 'usgs' })
        gauge.on('click', openGauge)
        openOnKey(gauge, openGauge)
        gauge.addTo(map)
        markers.current['zone-usgs'] = gauge

        for (const arm of ARM_LABELS) {
          L.marker(arm.at, {
            icon: L.divIcon({ className: 'hm-arm', html: arm.t, iconSize: [90, 20] }),
            interactive: false,
            keyboard: false,
          }).addTo(map)
        }

        // The whole-lake view also takes in the priority creeks' markers.
        const home = lakeLayers.current.lake.getBounds()
        MAP_CREEKS.filter((c) => c.priority).forEach((c) => home.extend(hydro.creeks[c.id].mouth))
        homeBounds.current = home
        map.fitBounds(home, HOME_PADDING)
        map.setMaxBounds(home.pad(0.3))
        map.setMinZoom(Math.max(9, Math.floor(map.getZoom()) - 1))
        const syncLabels = () => {
          const container = map!.getContainer()
          container.classList.toggle('hm-show-minor', map!.getZoom() >= CREEK_LABEL_ZOOM)
          container.classList.toggle('hm-compact', container.clientWidth < COMPACT_WIDTH && map!.getZoom() < CROWDED_LABEL_ZOOM)
        }
        map.on('zoomend', syncLabels)
        syncLabels()

        const reset = new L.Control({ position: 'bottomleft' })
        reset.onAdd = () => {
          const button = L.DomUtil.create('button', 'hm-reset')
          button.type = 'button'
          button.textContent = 'Whole lake'
          L.DomEvent.disableClickPropagation(button)
          button.addEventListener('click', () => map!.fitBounds(home, HOME_PADDING))
          return button
        }
        reset.addTo(map)

        // Show a creek named in the address, or one picked before the map finished loading.
        const wanted = embedded ? null : new URLSearchParams(window.location.search).get('creek')
        if (wanted && MAP_CREEKS.some((c) => c.id === wanted)) selectRef.current({ kind: 'creek', id: wanted })
        else if (previous.current) selectRef.current(previous.current)
        setMapFailed(false)
      } catch {
        if (!cancelled) setMapFailed(true)
      }
    })()

    return () => {
      cancelled = true
      map?.remove()
      mapRef.current = null
      markers.current = {}
      lineLayers.current = {}
      lakeLayers.current = {}
      previous.current = null
    }
  }, [embedded])

  const approximate = selection?.kind === 'creek' && approximateIds.current.has(selection.id)
  return { mapEl, selection, select, clear, mapFailed, approximate }
}
