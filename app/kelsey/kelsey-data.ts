// Static data for the Kelsey Creek detail page (ported from public/kelsey.html).

export interface PopPoint {
  yr: number
  count: number
  est?: boolean
  ctx: string
}

/** Lake-wide spawner counts (same data/logic as the homepage timeline). */
export const popData: PopPoint[] = [
  { yr: 2013, count: 500, est: true, ctx: 'Drought era. Kelsey ran low. Survey methods still being standardized.' },
  { yr: 2014, count: 1119, ctx: 'CA lists hitch as Threatened. Kelsey among primary spawning streams.' },
  { yr: 2016, count: 693, ctx: 'Kelsey and Adobe carry the bulk of the spawning effort.' },
  { yr: 2017, count: 517, ctx: '★ Kelsey most frequented tributary. First year of USGS baseline gillnet surveys.' },
  { yr: 2018, count: 1153, ctx: 'Adobe leads; Kelsey still a major contributor this season.' },
  { yr: 2019, count: 612, ctx: '★ Kelsey most frequented again. USGS catches down ~55% from 2017 baseline.' },
  { yr: 2020, count: 1672, ctx: '★★ PEAK: ALL 1,672 hitch observed lake-wide were in Kelsey exclusively. Zero adults at any other tributary.' },
  { yr: 2021, count: 120, ctx: 'Catastrophic drought. Only 120 spawners. Most tributaries ran completely dry.' },
  { yr: 2022, count: 306, ctx: 'Still in crisis. USGS gillnet at ~4% of 2017 baseline. Kelsey flow marginal.' },
  { yr: 2023, count: 2548, ctx: 'Record year after heavy winter rains. Kelsey among leading contributors.' },
  { yr: 2024, count: 1042, ctx: 'CDFW confirms adults at Kelsey. Federal ESA listing proposed January 2025.' },
  { yr: 2025, count: 1567, ctx: 'CDFW confirms adults at Kelsey. 1,567 spawners recorded lake-wide.' },
]

/** Field photo grid (in display order). Cards without a thumb render as placeholders. */
export const infoCards: { variant: '' | 'grn' | 'amb' | 'red'; title: string; body: string }[] = [
  { variant: 'grn', title: '✓ 2024 to 2025 Survey Status', body: 'Adult hitch confirmed at Kelsey Creek in both CDFW visual surveys. Among the leading active tributaries each season.' },
  { variant: '', title: '📍 Location', body: 'Rises in western Mayacamas Mountains · flows through Kelseyville and Big Valley · enters Clear Lake at Clear Lake State Park, south shore.' },
  { variant: '', title: '🔬 Monitoring Infrastructure', body: 'USGS streamflow gauge (11449500) · HOBO temperature loggers · CDFW annual visual surveys · LCWPD community science program.' },
  { variant: 'amb', title: '⚠ Groundwater Pressure', body: 'Big Valley Basin pumping can rapidly dry the lower creek during spawning season. CA State Water Board issued 2024 monitoring orders for major pumpers.' },
]

export const barriers: { tag: string; tagClass: 'good' | 'warn' | 'critical'; title: string; body: string }[] = [
  { tag: 'Not Started', tagClass: 'warn', title: 'Main Street Barrier Removal', body: 'The Main Street crossing in downtown Kelseyville is a documented migration barrier. A removal project has been funded, but work has not started. When complete, it would open additional upstream spawning habitat and reduce delay-related mortality.' },
  { tag: 'Monitoring Orders 2024', tagClass: 'warn', title: 'Big Valley Groundwater Pumping', body: 'Agricultural pumping in the Big Valley Basin can rapidly dry the lower creek during spawning and rearing windows. The CA State Water Board issued 2024 reporting orders for major pumpers, a first step toward regulatory protection.' },
  { tag: 'Critical Risk', tagClass: 'critical', title: 'Late-Season Flow Cutoff', body: 'In 2021, catastrophic drought left only 120 hitch lake-wide as tributaries ran dry. Juveniles rearing in the creek were stranded when flow ceased. The Hitch Rescue Team responds to these events. Always call (707) 263-2344 if you spot stranded fish.' },
]

export const survey: { year: string; status: string; badge?: string; statusClass: 'g' | 'a' | 'r'; count: string; notes: string }[] = [
  { year: '2026', status: 'None seen by volunteers', statusClass: 'a', count: 'N/A', notes: 'Volunteer survey, Mar 9 to May 17. It began after the run had started, and CDFW results are not included' },
  { year: '2025', status: 'Confirmed', statusClass: 'g', count: '1,567', notes: 'Among leading tributaries' },
  { year: '2024', status: 'Confirmed', statusClass: 'g', count: '1,042', notes: 'Federal ESA listing proposed Jan 2025' },
  { year: '2023', status: 'Confirmed', statusClass: 'g', count: '2,548 ★', notes: 'Record year after heavy winter rains' },
  { year: '2022', status: 'Limited', statusClass: 'a', count: '306', notes: 'Drought year, marginal flow' },
  { year: '2021', status: 'Dry / near-zero', statusClass: 'r', count: '120', notes: 'Catastrophic drought: tributaries ran dry' },
  { year: '2020', status: 'ALL 1,672 here', badge: '★★ Kelsey only', statusClass: 'g', count: '1,672', notes: 'Every hitch observed lake-wide was in Kelsey' },
  { year: '2019', status: 'Most frequented', badge: '★', statusClass: 'g', count: '612', notes: 'Kelsey primary stream that season' },
  { year: '2018', status: 'Active', statusClass: 'g', count: '1,153', notes: 'Adobe led; Kelsey major contributor' },
  { year: '2017', status: 'Most frequented', badge: '★', statusClass: 'g', count: '517', notes: 'First year USGS baseline gillnet surveys' },
]

export const nearby = [
  { href: '/creek/cole', name: 'Cole Creek', sub: 'Restoration · 1.55 mi' },
  { href: '/adobe', name: 'Adobe Creek', sub: 'Historic #2 spawning stream' },
  { href: '/creek/manning', name: 'Manning Creek', sub: 'Active spawn · Big Valley' },
]
