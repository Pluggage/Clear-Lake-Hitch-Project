export type CreekStatus = 'active' | 'concern' | 'none'
export type TagVariant = 'active' | 'priority' | 'restore' | 'concern' | 'barrier' | 'none' | 'historical'

export interface Creek {
  href: string
  name: string
  /** lowercase search key (matches the old data-name attribute) */
  searchName: string
  status: CreekStatus
  /** representative card photo; flagship creeks with real photos only */
  image?: string
  location: string
  description: string
  tags: { label: string; variant: TagVariant }[]
}

/** The 9 priority tributaries shown in the hero mini-chart. */
export const priorityTributaries: { name: string; pct: number; bar: string; label: string; labelColor: string }[] = [
  { name: 'Kelsey Creek', pct: 95, bar: '#2d7a3a', label: 'Active', labelColor: '#6ee7b7' },
  { name: 'Adobe Creek', pct: 90, bar: '#2d7a3a', label: 'Active', labelColor: '#6ee7b7' },
  { name: 'Burns Valley', pct: 85, bar: '#2d7a3a', label: 'Active', labelColor: '#6ee7b7' },
  { name: 'Manning Creek', pct: 80, bar: '#2d7a3a', label: 'Active', labelColor: '#6ee7b7' },
  { name: 'Forbes Creek', pct: 75, bar: '#2d7a3a', label: 'Active', labelColor: '#6ee7b7' },
  { name: 'Scotts Creek', pct: 72, bar: '#2d7a3a', label: 'Active', labelColor: '#6ee7b7' },
  { name: 'Cole Creek', pct: 60, bar: '#c87800', label: 'Restore', labelColor: '#fcd34d' },
  { name: 'Morrison Creek', pct: 50, bar: '#1a6fa8', label: 'Survey', labelColor: '#7fd8ff' },
  { name: 'Seigler System', pct: 30, bar: '#c0392b', label: 'Concern', labelColor: '#fca5a5' },
]

export const creeks: Creek[] = [
  {
    href: '/adobe', name: 'Adobe Creek', searchName: 'adobe creek', status: 'active',
    image: '/creek-photos/adobe/01.webp',
    location: 'South shore, Big Valley',
    description: 'Historic #2 spawning stream, most frequented in 2016, 2018, 2022, 2023, 2025. Volunteers counted 1,017 adults in March 2026. Highland Creek joins upstream.',
    tags: [{ label: 'Active', variant: 'active' }, { label: 'Barriers', variant: 'barrier' }],
  },
  {
    href: '/creek/alley-creek', name: 'Alley Creek', searchName: 'alley creek', status: 'none',
    image: '/creek-photos/alley-creek/02.webp',
    location: 'N shore, Scotts Creek watershed',
    description: 'Joins Clover Creek before feeding into the Scotts Creek system. Part of the largest single freshwater input to Clear Lake via Rodman Slough. Volunteers counted 9 adults in 2025 and none in 2026.',
    tags: [{ label: 'Scotts feeder', variant: 'none' }],
  },
  {
    href: '/burns', name: 'Burns Valley Creek', searchName: 'burns valley creek', status: 'active',
    image: '/creek-photos/burns/01.webp',
    location: 'SE shore, rearing habitat',
    description: 'Rearing habitat: ~4,000 juvenile hitch and thousands of larvae documented in 2024. Major juvenile nursery on the SE shore. No adults seen in 2025 or 2026 surveys.',
    tags: [{ label: 'Rearing habitat', variant: 'none' }, { label: 'Active 2024', variant: 'active' }],
  },
  {
    href: '/creek/clover-creek', name: 'Clover Creek', searchName: 'clover creek', status: 'active',
    image: '/creek-photos/clover-creek/01.webp',
    location: 'N shore, Middle Creek feeder',
    description: 'Joins Middle Creek before the combined flow enters Scotts Creek and Rodman Slough. Part of the Scotts watershed system. Volunteers counted 29 adults here in 2025 and 2 in 2026.',
    tags: [{ label: 'Active 2025-26', variant: 'active' }, { label: 'Scotts feeder', variant: 'none' }],
  },
  {
    href: '/creek/cole', name: 'Cole Creek', searchName: 'cole creek', status: 'concern',
    image: '/creek-photos/cole/04.webp',
    location: 'South shore, East of Kelsey',
    description: 'Funded restoration project: 1.55 miles of hitch spawning habitat. Downstream reach ran dry in 2024. Volunteers counted 52 adults in March 2026. USGS gauged (discharge + temp).',
    tags: [{ label: 'Restoration', variant: 'restore' }, { label: 'Active 2026', variant: 'active' }],
  },
  {
    href: '/creek/cooper-creek', name: 'Cooper Creek', searchName: 'cooper creek', status: 'active',
    image: '/creek-photos/cooper-creek/03.webp',
    location: 'N shore, Scotts Creek feeder',
    description: 'Feeds into Scotts Creek on the north shore. Dayle Creek joins upstream. Volunteers counted 54 adults in April and May 2026, after seeing none in 2025.',
    tags: [{ label: 'Active 2026', variant: 'active' }, { label: 'Scotts feeder', variant: 'none' }],
  },
  {
    href: '/creek/copsey', name: 'Copsey Creek', searchName: 'copsey creek', status: 'active',
    image: '/creek-photos/copsey/01.webp',
    location: 'East shore, Seigler Canyon system',
    description: 'Adults confirmed three years in a row. The District counted 95 between March 5 and May 21, 2026, up from 57 in 2025. The most encouraging signal from the Seigler Canyon drainage in two decades.',
    tags: [{ label: 'Active 2024-26', variant: 'active' }, { label: 'Cache Creek system', variant: 'none' }],
  },
  {
    href: '/creek/dayle-creek', name: 'Dayle Creek', searchName: 'dayle creek', status: 'none',
    image: '/creek-photos/dayle-creek/01.webp',
    location: 'N shore, Cooper Creek feeder',
    description: 'Feeds into Cooper Creek, which feeds Scotts Creek. Part of the broader Rodman Slough watershed on the north shore. Volunteers saw no adults in 2025 or 2026.',
    tags: [{ label: 'Scotts feeder', variant: 'none' }],
  },
  {
    href: '/forbes', name: 'Forbes Creek', searchName: 'forbes creek', status: 'active',
    image: '/creek-photos/forbes/02.webp',
    location: 'West shore, Lakeport',
    description: '4.7-mile stream entering Clear Lake at Lakeport. Adults confirmed every year from 2024 to 2026. In March 2026, hitch spawned just below the Highway 29 culvert.',
    tags: [{ label: 'Active 2024-26', variant: 'active' }],
  },
  {
    href: '/creek/hendricks', name: 'Hendricks Creek', searchName: 'hendricks creek', status: 'active',
    image: '/creek-photos/hendricks/02.webp',
    location: 'N shore, Scotts Creek feeder',
    description: 'The District counted 9 adults on March 5, 2026, after none in 2025 and 7 in 2024. Feeds into Scotts Creek. Pool Creek joins upstream.',
    tags: [{ label: 'Active 2026', variant: 'active' }, { label: 'Scotts feeder', variant: 'none' }],
  },
  {
    href: '/creek/highland-creek', name: 'Highland Creek', searchName: 'highland creek', status: 'none',
    image: '/creek-photos/highland-creek/01.webp',
    location: 'South shore, Adobe Creek feeder',
    description: 'Joins Adobe Creek upstream in the south-shore drainage. Conditions in Highland directly affect the Adobe Creek spawning reach. No adult hitch seen in District surveys from 2024 to 2026.',
    tags: [{ label: 'Adobe feeder', variant: 'none' }],
  },
  {
    href: '/creek/hill', name: 'Hill Creek', searchName: 'hill creek', status: 'none',
    image: '/creek-photos/hill/01.webp',
    location: 'South shore, McGaugh feeder',
    description: 'No adults observed from 2024 to 2026. Upstream feeder to McGaugh Slough. Access requires McGaugh to connect to the lake first.',
    tags: [{ label: 'No adults 2024-26', variant: 'concern' }, { label: 'McGaugh feeder', variant: 'none' }],
  },
  {
    href: '/kelsey', name: 'Kelsey Creek', searchName: 'kelsey creek', status: 'active',
    image: '/creek-photos/kelsey/09.webp',
    location: 'South shore, Clear Lake State Park',
    description: 'In 2020 every single one of the 1,672 hitch observed lake-wide was here. The most critical active spawning tributary. USGS gauged.',
    tags: [{ label: '#1 Active', variant: 'active' }, { label: 'Barrier removal', variant: 'restore' }],
  },
  {
    href: '/creek/lucerne', name: 'Lucerne Creek', searchName: 'lucerne creek', status: 'none',
    image: '/creek-photos/lucerne/01.webp',
    location: 'NE shore, rearing habitat',
    description: 'Rearing habitat near the town of Lucerne on the NE shore. Volunteers saw no adult hitch in 2025 or 2026.',
    tags: [{ label: 'Rearing habitat', variant: 'none' }],
  },
  {
    href: '/creek/lyons', name: 'Lyons Creek', searchName: 'lyons creek', status: 'none',
    image: '/creek-photos/lyons/01.webp',
    location: 'NW shore, Upper Arm',
    description: 'Listed in historical hitch habitat documentation as a spawning tributary. Volunteers saw no adults in 2025 or 2026.',
    tags: [{ label: 'Historical spawn', variant: 'historical' }],
  },
  {
    href: '/creek/manning', name: 'Manning Creek', searchName: 'manning creek', status: 'active',
    image: '/creek-photos/manning/03.webp',
    location: 'SW shore, Big Valley',
    description: 'CDFW confirmed adults 2024 and 2025, and volunteers counted 25 on March 11, 2026. Thompson Creek was rerouted into Manning Creek, and both drain together to the lake.',
    tags: [{ label: 'Active 2024-26', variant: 'active' }],
  },
  {
    href: '/creek/mcgaugh', name: 'McGaugh Slough', searchName: 'mcgaugh slough', status: 'none',
    image: '/creek-photos/mcgaugh/01.webp',
    location: 'South shore, between Manning & Adobe',
    description: 'No adults observed from 2024 to 2026. Its flow broke up by early April 2026. Hill Creek joins upstream. Positioned between two active tributaries.',
    tags: [{ label: 'No adults 2024-26', variant: 'concern' }],
  },
  {
    href: '/creek/middle-creek', name: 'Middle Creek', searchName: 'middle creek', status: 'none',
    image: '/creek-photos/middle-creek/02.webp',
    location: 'N shore, Upper Lake, Scotts feeder',
    description: 'Flows through Upper Lake, joins Scotts Creek before Rodman Slough. UC Davis TERC flow monitoring. No water temp data. Volunteers saw no adults in 2025 or 2026.',
    tags: [{ label: 'Scotts feeder', variant: 'none' }, { label: 'UC Davis monitored', variant: 'none' }],
  },
  {
    href: '/creek/morrison', name: 'Morrison Creek', searchName: 'morrison creek', status: 'none',
    image: '/creek-photos/morrison/01.webp',
    location: 'NE shore, Upper Arm',
    description: 'Listed in USFWS Species Status Assessment as a historical hitch spawning tributary. Volunteers saw no adults in 2025 or 2026.',
    tags: [{ label: 'Historical spawn', variant: 'historical' }],
  },
  {
    href: '/creek/perini-creek', name: 'Perini Creek', searchName: 'perini creek', status: 'none',
    image: '/creek-photos/perini-creek/01.webp',
    location: 'East shore, Seigler Canyon system',
    description: 'Feeds into Seigler Canyon Creek on the east shore. Part of the Cache Creek drainage. Historical spawning tributary. No adult hitch seen in District surveys from 2024 to 2026.',
    tags: [{ label: 'Seigler system', variant: 'none' }, { label: 'Historical spawn', variant: 'historical' }],
  },
  {
    href: '/creek/pool-creek', name: 'Pool Creek', searchName: 'pool creek', status: 'none',
    image: '/creek-photos/pool-creek/01.webp',
    location: 'N shore, Hendricks Creek feeder',
    description: 'Feeds into Hendricks Creek, which feeds Scotts Creek. District surveys found no fish of any species here from 2024 to 2026, so a barrier to fish passage is possible.',
    tags: [{ label: 'Scotts feeder', variant: 'none' }],
  },
  {
    href: '/creek/rodman-slough', name: 'Rodman Slough', searchName: 'rodman slough', status: 'active',
    location: 'North shore, largest inflow',
    description: 'Entry point for the entire Scotts Creek watershed. Scotts Creek (~24% of lake inflow, 30 miles) and Middle Creek enter the lake here.',
    tags: [{ label: 'Active', variant: 'active' }, { label: '~24% lake inflow', variant: 'none' }],
  },
  {
    href: '/creek/rumsey', name: 'Rumsey Slough', searchName: 'rumsey slough', status: 'none',
    image: '/creek-photos/rumsey/01.webp',
    location: 'South shore, historic Thompson Creek channel',
    description: 'Enters between Manning and Adobe Creeks. Historic Thompson Creek channel once drained here before being rerouted into Manning.',
    tags: [{ label: 'Historic channel', variant: 'none' }],
  },
  {
    href: '/creek/schindler', name: 'Schindler Creek', searchName: 'schindler creek', status: 'none',
    image: '/creek-photos/schindler/01.webp',
    location: 'East end, rearing habitat in the Keys',
    description: 'Rearing habitat in the Clearlake Oaks Keys area. No adult hitch seen in District surveys from 2024 to 2026.',
    tags: [{ label: 'Rearing habitat', variant: 'none' }, { label: 'The Keys', variant: 'none' }],
  },
  {
    href: '/creek/scotts-creek', name: 'Scotts Creek', searchName: 'scotts creek', status: 'active',
    image: '/creek-photos/scotts-creek/01.webp',
    location: 'N shore, Rodman Slough, largest stream',
    description: '30-mile watershed providing ~24% of all Clear Lake inflow. Enters via Rodman Slough. In 2026, hitch were counted in three creeks that feed it (Hendricks, Cooper, and Clover) but not at the Scotts Creek survey sites.',
    tags: [{ label: 'Active', variant: 'active' }, { label: 'USGS + UC Davis gauged', variant: 'none' }],
  },
  {
    href: '/creek/seigler-system', name: 'Seigler Canyon Creek', searchName: 'seigler canyon creek', status: 'concern',
    image: '/creek-photos/seigler-system/03.webp',
    location: 'East shore, Cache Creek drainage',
    description: 'One adult was counted by volunteers in March 2025, the first confirmed since ~2004. None were seen in 2026. Copsey Creek (same system) has had adults every year from 2024 to 2026.',
    tags: [{ label: '1 adult since ~2004', variant: 'concern' }, { label: 'Cache Creek system', variant: 'none' }],
  },
  {
    href: '/creek/thompson', name: 'Thompson Creek', searchName: 'thompson creek', status: 'active',
    image: '/creek-photos/thompson/02.webp',
    location: 'SW shore, Manning Creek feeder',
    description: 'CDFW confirmed adults 2024 and 2025, and a volunteer photographed hitch here on March 2, 2026. Rerouted from Rumsey Slough, it now feeds Manning Creek in the Big Valley corridor.',
    tags: [{ label: 'Active 2024-26', variant: 'active' }, { label: 'Manning feeder', variant: 'none' }],
  },
]
