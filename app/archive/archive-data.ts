// Archive entries — extracted verbatim from public/archive.html.
export interface ArchiveEntry {
  title: string
  year: number
  source: string
  agency?: string
  summary: string
  takeaways: string[]
  tags: string[]
  locations?: string[]
  url: string
  /** Set when an entry covers more than one document; replaces the single "View report" button. */
  links?: { label: string; url: string }[]
}

export const ARCHIVE: ArchiveEntry[] = [

  /* ─────────────────────────────────────────
     LAKE COUNTY WATERSHED PROTECTION DISTRICT
  ───────────────────────────────────────── */
  {
    title: "District 2026 Visual Spawner Surveys of Clear Lake Hitch on Clear Lake Tributaries",
    year: 2026,
    source: "Lake County Watershed Protection District, Taylor Woodruff & Chris Childers (December 2026)",
    agency: "LCWPD",
    summary: "Third year of the District's annual hitch spawner survey, covering 14 sites on 10 tributaries from February 19 to May 29, 2026. Staff counted 131 adult hitch in Copsey, Forbes, and Hendricks creeks, compared with 266 in 2025 and 23 in 2024.",
    takeaways: [
      "131 adult hitch observed: 95 at Copsey Creek, 27 at Forbes Creek, and 9 at Hendricks Creek",
      "Spawning started about four weeks earlier than in 2025, which may give eggs and larvae more time to develop before flows drop",
      "Hitch first appeared in Copsey Creek once the water passed 13°C, were absent for five weeks after it cooled, and returned as it warmed",
      "Forbes Creek had 182 fewer adults than in 2025 at the survey site, but spawning hitch and a large egg mass were found upstream, just below the Highway 29 culvert",
      "Hitch in lower Copsey Creek spawned near nesting black bass, sunfish, and carp, which may prey on or compete with them",
      "Pool Creek had no fish of any species for the third year in a row. The report recommends checking for barriers to fish passage"
    ],
    tags: ["spawning","monitoring","population","tributaries","temperature","bass predation","fish passage","2026"],
    locations: ["forbes","scotts_sys","seigler_sys","burns","schindler"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18338"
  },
  {
    title: "Community Science 2026 Visual Spawner Surveys of Clear Lake Hitch on Clear Lake Tributaries",
    year: 2026,
    source: "Lake County Watershed Protection District, Taylor Woodruff & Chris Childers (December 2026)",
    agency: "LCWPD",
    summary: "Second year of the District's community science spawner survey. Trained volunteers watched 36 sites on 25 tributaries from March 9 to May 17, 2026, and counted 1,152 adult hitch in six creeks.",
    takeaways: [
      "1,152 adult hitch observed: Adobe (1,017), Cooper (54), Cole (52), Manning (25), Clover (2), and Forbes (2)",
      "Adobe Creek at Big Valley Road had the largest counts, with 500 hitch on both March 9 and March 16",
      "The total is lower than the 3,347 counted in 2025, but the report says not to read this as a drop in population. Spawning began before the 2026 survey started, so the early part of the run was missed",
      "Volunteers photographed hitch in Adobe and Thompson creeks on March 2, a week before the survey began",
      "No hitch were seen at the other sites, including Kelsey Creek. That does not prove they were absent",
      "District staff reviewed volunteer sightings and confirmed the large March 16 count in the field"
    ],
    tags: ["spawning","community science","monitoring","adobe","manning","tributaries","2026","citizen science"],
    locations: ["adobe","kelsey","manning","thompson","forbes","cole","burns","schindler","seigler_sys","scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18337"
  },
  {
    title: "District 2025 Visual Spawner Surveys of Clear Lake Hitch on Clear Lake Tributaries",
    year: 2025,
    source: "Lake County Watershed Protection District, Taylor Woodruff & Chris Childers",
    agency: "LCWPD",
    summary: "Second year of the District's annual CLH visual spawner program, covering 14 sites on 10 tributaries (Feb 20 to May 30, 2025). Documented 266 adult hitch at Forbes and Copsey creeks, a large increase over the 23 observed in 2024, and thousands of larval fish across most monitored tributaries.",
    takeaways: [
      "266 adult hitch observed: 209 at Forbes Creek (peak 150 on March 27) and 57 at Copsey Creek (peak 51 on April 11)",
      "Forbes Creek spawning season began 22 days earlier and lasted 22 days longer than in 2024, with 203 more individuals",
      "No adult hitch observed at Burns Valley, Highland, Perini, Pool, Schindler, Scotts, or Seigler Canyon in either 2024 or 2025",
      "20 black bass documented in Copsey Creek; multiple males observed aggressively disrupting spawning hitch on nesting beds",
      "7,623 larval/YOY fish observed; Pool Creek had zero fish for the second consecutive year, possible passage barrier confirmed",
      "Streamflow disconnections at Forbes and Schindler on May 21; continuous flow at Forbes likely aided juvenile emigration to the lake",
      "Findings suggest hitch may not spawn annually in all tributaries, less opportunistic behavior than previously assumed"
    ],
    tags: ["spawning","monitoring","population","tributaries","larvae","juveniles","bass predation","fish passage","2025"],
    locations: ["forbes","scotts_sys","seigler_sys","burns","schindler"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15454"
  },
  {
    title: "Community Science 2025 Visual Spawner Surveys of Clear Lake Hitch on Clear Lake Tributaries",
    year: 2025,
    source: "Lake County Watershed Protection District, Taylor Woodruff & Chris Childers",
    agency: "LCWPD",
    summary: "First year of the District's community science CLH spawner program, deploying 33 trained volunteers across 36 fixed sites on 26 tributaries from March 9 through May 17, 2025. Community scientists collectively observed 3,347 adult hitch, the most geographically comprehensive single-season spawner survey in the program's history.",
    takeaways: [
      "3,347 adult hitch observed at 9 tributaries: Adobe (3,095), Alley (9), Clover/Diversion (99), Forbes (16), Kelsey (25), Manning (52), Seigler Canyon (1), Thompson (50)",
      "Adobe Creek dominant: site 2 at Big Valley Rd recorded 2,055 adults including back-to-back 1,000-fish counts on March 25 and April 8",
      "33 community scientists trained in two workshops (Feb 27 and March 5, 2025); three private property sites added via landowner commitment",
      "No hitch observed at Burns Valley, Clayton, Cole, Cooper, Dayle, Hill, Lucerne, Lyons, McGaugh, Middle, Molesworth, Morrison, or Scotts creeks",
      "Data quality-controlled by District staff; observations fed into the Clear Lake Hitch Data Synthesis Team's watershed-wide population model",
      "First documented use of community science at this scale for CLH, extends geographic coverage far beyond what District staff can survey alone"
    ],
    tags: ["spawning","community science","monitoring","adobe","kelsey","manning","tributaries","2025","citizen science"],
    locations: ["adobe","kelsey","manning","thompson","forbes","cole","seigler_sys","scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15455"
  },
  {
    title: "District 2024 Visual Spawner Surveys of Clear Lake Hitch on Clear Lake Tributaries",
    year: 2024,
    source: "Lake County Watershed Protection District, Taylor Woodruff",
    agency: "LCWPD",
    summary: "First year of the District's annual CLH visual spawner survey program, monitoring 14 sites on 10 tributaries from March 20 through July 18, 2024. Confirmed adult hitch at three tributaries and documented large juvenile cohorts in Burns Valley Creek.",
    takeaways: [
      "23 adult hitch observed: Copsey Creek (Mar to May), Forbes Creek (Apr 18), Hendricks Creek (Apr 2)",
      "Approximately 4,000 juvenile hitch and Sacramento blackfish observed in Burns Valley Creek",
      "4,554 total larvae/YOY counted across all surveyed tributaries",
      "Seigler Canyon Creek has had no confirmed adults since approximately 2004",
      "Pool Creek had zero fish observed, potential passage barrier flagged for investigation",
      "Schindler Creek site SCH_01 discontinued due to poor visibility; relocated upstream for 2025"
    ],
    tags: ["spawning","monitoring","population","tributaries","juveniles","larvae","burns valley","2024"],
    locations: ["forbes","burns","seigler_sys","schindler"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15453"
  },

  /* ─────────────────────────────────────────
     CDFW: VISUAL SPAWNER SURVEYS
  ───────────────────────────────────────── */
  {
    title: "2025 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2025,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "CDFW's 2025 annual visual spawner survey covering primary spawning tributaries including Adobe, Kelsey, and Manning creeks. Combined with District and Community Science data, the 2025 total reached 1,567 spawners, a solid year above recent low points, though well below the 2023 record.",
    takeaways: [
      "Adobe and Kelsey Creeks led as primary spawning sites in 2025",
      "Combined 2025 watershed-wide total: ~1,567 adult spawners (all programs combined)",
      "Results consistent with District and Community Science surveys, multiple crews confirming the same pattern",
      "Data contributed to the Clear Lake Hitch Data Synthesis Team's relative population estimate"
    ],
    tags: ["spawning","population","monitoring","adobe","kelsey","tributaries","2025"],
    locations: ["adobe","kelsey","manning"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15223"
  },
  {
    title: "2024 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2024,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "CDFW's 2024 spawner survey documenting 1,042 adult hitch across Clear Lake tributaries. Despite adequate rainfall and a high in-lake CDFW capture rate, spawner counts were lower than expected, a finding that informed the hypothesis that hitch may not rely on tributaries for spawning every year.",
    takeaways: [
      "1,042 adult hitch observed, lower than expected given adequate rainfall and strong in-lake survey numbers",
      "High in-lake captures during concurrent CDFW mark-recapture survey suggested larger lake population than tributary counts implied",
      "Finding raised hypothesis that hitch exhibit less annual tributary spawning dependency than previously assumed",
      "Federal ESA listing proposed in January 2025 following submission of this season's data"
    ],
    tags: ["spawning","population","monitoring","tributaries","2024","CDFW"],
    locations: ["adobe","kelsey","manning"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15224"
  },
  {
    title: "2023 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2023,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Documents the record 2023 spawning season in which 2,548 adult hitch were observed, the highest count in the history of the monitoring program. The surge followed three consecutive drought years (2020 to 2022) that severely depressed spawning activity.",
    takeaways: [
      "2,548 adult hitch, all-time record for CDFW visual spawner surveys",
      "Recovery driven by record winter 2022-23 rainfall that restored tributary flows",
      "Multi-tributary use confirmed, with several creeks active that had been dry or disconnected in prior years",
      "Record count followed the February 2023 Lake County emergency declaration, a consequential but coincidental sequence"
    ],
    tags: ["spawning","population","record","recovery","rainfall","2023"],
    locations: ["adobe","kelsey","manning","forbes"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15225"
  },
  {
    title: "2022 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2022,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Documents the second consecutive crisis-level spawning season with only 306 adult hitch observed, a small recovery from 2021's catastrophic 120-fish low but still over 88% below the 2020 count.",
    takeaways: [
      "306 adult hitch observed, second consecutive drought-year crash",
      "Continued tributary dewatering prevented access to most historical spawning habitat",
      "Lake County emergency declaration in February 2023 followed directly from this and 2021 data",
      "USGS gillnet data simultaneously showed ~4% of 2017 baseline in-lake abundance"
    ],
    tags: ["spawning","drought","population","crisis","2022"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15226"
  },
  {
    title: "2021 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2021,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Documents the lowest single-year spawner count in CDFW survey history: only 120 adult hitch observed. A catastrophic drought-induced crash following the strong 2020 season of 1,672 spawners, a 93% year-over-year decline.",
    takeaways: [
      "120 adult hitch, lowest count in CDFW survey history; 93% crash from 2020",
      "Sustained drought caused nearly all spawning tributaries to dry before hitch could complete migration",
      "Near-complete spawning failure, minimal recruitment expected from this cohort",
      "Triggered escalating conservation concern that led to the 2023 Lake County emergency declaration"
    ],
    tags: ["spawning","drought","population","crisis","2021","catastrophic decline"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15227"
  },
  {
    title: "2020 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2020,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Documents the strongest spawning season since surveys began, with 1,672 adult hitch observed, all concentrated in Kelsey Creek. A notable single-tributary dominance event suggesting Kelsey was the only tributary with adequate flow that year.",
    takeaways: [
      "1,672 adult hitch, best season in over a decade at time of survey",
      "All 1,672 fish were observed exclusively in Kelsey Creek. No other tributary had adequate flow",
      "Single-creek concentration raises concern about redundancy: if Kelsey fails, the entire spawning run fails",
      "Immediately preceded the 2021 crash. The contrast underscores the population's volatility under drought conditions"
    ],
    tags: ["spawning","population","kelsey","single-tributary","2020","flow"],
    locations: ["kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15228"
  },
  {
    title: "2019 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2019,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Below-average year with 612 adult hitch observed. USGS gillnet data from the same year showed catches already ~55% below the 2017 baseline, suggesting the in-lake population decline was already underway.",
    takeaways: [
      "612 adult hitch observed, below 10-year average",
      "Concurrent USGS gillnet survey showed ~55% decline from 2017 baseline",
      "Multiple tributaries active but at lower densities than 2018",
      "Strontium isotope study published same year confirmed ephemeral tributary use patterns"
    ],
    tags: ["spawning","population","2019","decline"],
    locations: ["kelsey","adobe","manning"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15229"
  },
  {
    title: "2018 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2018,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Strong year with 1,153 adult hitch observed. Adobe Creek was the most frequented tributary. USGS gillnet surveys had just launched the prior year, providing the first systematic in-lake abundance baseline.",
    takeaways: [
      "1,153 adult hitch, strong season, second only to 2020 at that point",
      "Adobe Creek was the most frequently used spawning tributary in 2018",
      "First year of concurrent USGS gillnet monitoring providing in-lake context",
      "PIT tagging studies underway at Kelsey and Adobe to track migration timing"
    ],
    tags: ["spawning","population","adobe","2018"],
    locations: ["adobe","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15230"
  },
  {
    title: "2017 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2017,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Baseline year for modern monitoring with 517 adult hitch observed. The concurrent launch of USGS gillnet surveys established the quantitative in-lake abundance benchmark against which the subsequent 96% decline was measured.",
    takeaways: [
      "517 adult hitch observed, establishes the modern visual survey baseline alongside USGS gillnet program launch",
      "USGS gillnet catch in 2017 became the reference '100%' value against which all future years are compared",
      "Multiple tributaries active across the watershed",
      "PIT tagging program at Kelsey and Adobe entering its final year"
    ],
    tags: ["spawning","population","baseline","2017","USGS"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15231"
  },
  {
    title: "2016 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2016,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "693 adult hitch observed. Adobe Creek was again the most frequently used spawning tributary. PIT tagging program active at Kelsey and Adobe.",
    takeaways: [
      "693 adult hitch, moderate year",
      "Adobe Creek most frequently used tributary for second consecutive year",
      "PIT tagging data from 2016 used in movement and habitat studies",
      "No major flow disruptions reported for primary spawning tributaries"
    ],
    tags: ["spawning","population","2016","adobe"],
    locations: ["adobe","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15232"
  },
  {
    title: "2014 Clear Lake Hitch Visual Surveys on Clear Lake Tributaries",
    year: 2014,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "1,119 adult hitch observed in the same year the hitch was formally listed as threatened under the California ESA. Active PIT tagging program at Kelsey and Adobe creeks.",
    takeaways: [
      "1,119 adult hitch, strong season coinciding with the year of CA threatened listing",
      "CESA threatened listing took effect August 2014 following the formal status review",
      "PIT tagging program active; data from this year contributed to migration timing and habitat use studies",
      "Fish rescue operations documented at Adobe and Cooper creeks this season"
    ],
    tags: ["spawning","population","2014","CESA listing","PIT tagging"],
    locations: ["adobe","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15233"
  },

  /* ─────────────────────────────────────────
     CDFW: RELATIVE POPULATION ESTIMATES
  ───────────────────────────────────────── */
  {
    title: "2025 Clear Lake Hitch Relative Population Estimate: Clear Lake",
    year: 2025,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Annual mark-recapture based estimate of the Clear Lake hitch population within Clear Lake itself, using standardized gillnet surveys. Provides the in-lake abundance index to complement the tributary-based spawner counts.",
    takeaways: [
      "In-lake population estimate conducted using mark-recapture methodology",
      "Results compared against 2024 and 2023 estimates to track post-record-year trend",
      "Data shared with the Clear Lake Hitch Data Synthesis Team for integrated watershed population model",
      "In-lake abundance does not always track tributary spawner counts. The two measures assess different life stages"
    ],
    tags: ["population","mark-recapture","in-lake","abundance estimate","2025","CDFW"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15234"
  },
  {
    title: "2024 Clear Lake Hitch Relative Population Estimate: Clear Lake",
    year: 2024,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "In-lake mark-recapture population estimate for 2024. High capture rates relative to low tributary spawner counts that year raised the hypothesis that the hitch population does not uniformly rely on annual tributary spawning.",
    takeaways: [
      "High in-lake captures despite unexpectedly low 2024 tributary spawner counts (1,042)",
      "Suggests a portion of the population may overwinter or reproduce non-annually, important implication for management",
      "Mark-recapture data contributed to the Data Synthesis Team's cross-program population model",
      "Precedes proposed federal ESA listing in January 2025"
    ],
    tags: ["population","mark-recapture","in-lake","abundance estimate","2024"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15235"
  },
  {
    title: "2022 Clear Lake Hitch Relative Population Estimate: Clear Lake",
    year: 2022,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "In-lake population estimate conducted during the second consecutive drought-crisis year. Cross-referenced with USGS gillnet data showing ~4% of 2017 baseline, confirming a catastrophic population collapse in-lake as well as in tributaries.",
    takeaways: [
      "In-lake estimates confirmed extremely low hitch abundance consistent with USGS gillnet crash data",
      "~4% of 2017 in-lake baseline per USGS, further supported by CDFW data from the same period",
      "Combined with 306 tributary spawners, 2022 data formed the quantitative basis for the February 2023 emergency declaration",
      "Tribal monitoring teams from Robinson Rancheria, Habematolel Pomo, and Big Valley Rancheria contributed to survey effort"
    ],
    tags: ["population","mark-recapture","in-lake","crisis","drought","2022"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15236"
  },
  {
    title: "2021 Clear Lake Hitch Relative Population Estimate: Clear Lake",
    year: 2021,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "In-lake mark-recapture survey during the 2021 catastrophic drought year. Combined with only 120 tributary spawners, this dataset represented the lowest point in the documented history of the hitch population.",
    takeaways: [
      "Lowest in-lake abundance estimates in program history, consistent with 120-fish tributary count",
      "Nearly complete recruitment failure in 2021 meant minimal juvenile input to the lake population that year",
      "USGS gillnet data from 2021 showed ~14% of 2017 baseline, slightly higher than 2022's 4%",
      "Precipitated urgent multi-agency conservation response and accelerated federal listing petition"
    ],
    tags: ["population","mark-recapture","in-lake","drought","crisis","2021"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15237"
  },
  {
    title: "2020 Clear Lake Hitch Relative Population Estimate: Clear Lake",
    year: 2020,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "In-lake population estimate from the strong 2020 spawning season. All 1,672 tributary spawners were observed in Kelsey Creek, and this estimate captures the in-lake cohort that season produced.",
    takeaways: [
      "Stronger in-lake abundance consistent with the 1,672 Kelsey Creek tributary count",
      "Single-creek dependency in 2020 (Kelsey only) is significant. One infrastructure failure or low-flow event could collapse the entire cohort",
      "Kelsey Creek Main Street barrier removal project context: fish blocked below barrier that year contributed to congregation",
      "Immediately precedes the 2021 collapse. This cohort was the last normal-year class before the drought crisis"
    ],
    tags: ["population","mark-recapture","in-lake","kelsey","2020"],
    locations: ["lake","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15238"
  },
  {
    title: "2019 Clear Lake Hitch Relative Population Estimate: Clear Lake",
    year: 2019,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "In-lake mark-recapture estimate from 2019, a below-average year with 612 tributary spawners. USGS gillnet data simultaneously showed catches ~55% below the 2017 baseline.",
    takeaways: [
      "In-lake estimates consistent with 612 tributary spawner count and declining USGS gillnet trend",
      "2019 was the last year of the pre-drought baseline period before conditions deteriorated sharply",
      "Concurrent strontium isotope study confirmed which tributaries contributed most to lake recruitment",
      "Data contributed to USFWS Species Status Assessment used in 2025 federal listing proposal"
    ],
    tags: ["population","mark-recapture","in-lake","2019","baseline"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15239"
  },
  {
    title: "2019 Clear Lake Hitch Relative Population Estimate: Thurston Lake",
    year: 2019,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Population survey of the Clear Lake hitch subpopulation in Thurston Lake, a hydrologically isolated waterbody that supports a genetically distinct, conservation-critical refuge population. Thurston Lake is treated as a separate demographic unit by USFWS.",
    takeaways: [
      "Thurston Lake hitch population described as 'robust' in 2020 USGS assessment",
      "Complete hydrological isolation from Clear Lake means this population is not subject to the same lake-level and tributary flow pressures",
      "Treated as a distinct demographic unit in USFWS Species Status Assessment and federal listing proposal",
      "Critical redundancy: if the Clear Lake population collapses, Thurston Lake may be the last refuge"
    ],
    tags: ["population","thurston lake","isolated population","refuge","mark-recapture","2019"],
    locations: ["thurston"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15243"
  },
  {
    title: "2013 Clear Lake Hitch Relative Population Estimate: Cole and Kelsey Creeks",
    year: 2013,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Early mark-recapture survey focused specifically on Cole and Kelsey Creek populations, prior to the establishment of the full lake-wide monitoring program. Provides the earliest standardized baseline for these two critical southern tributaries.",
    takeaways: [
      "Pre-state-listing baseline for Kelsey and Cole Creek populations",
      "Kelsey Creek has historically been the most important spawning tributary. This survey established early reference counts",
      "Cole Creek Restoration Project now aims to restore 1.55 miles of habitat adjacent to Kelsey",
      "Data contributed to the 2014 CESA status review and threatened listing determination"
    ],
    tags: ["population","mark-recapture","kelsey","cole","baseline","2013"],
    locations: ["kelsey","cole"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15262"
  },

  /* ─────────────────────────────────────────
     CDFW: PIT TAGGING STUDIES
  ───────────────────────────────────────── */
  {
    title: "Clear Lake Hitch PIT Tagging Study at Kelsey and Adobe Creeks: 2017",
    year: 2017,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Final year of the four-year PIT tagging study at Kelsey and Adobe creeks. Tracked individual hitch movement, migration timing, and tributary fidelity using passive integrated transponder tags, the most direct method for monitoring individual spawning behavior.",
    takeaways: [
      "Final year of 2014 to 2017 PIT tagging program at Kelsey and Adobe",
      "Individual fish tracking confirmed spawning site fidelity: hitch return to the same tributary in successive years",
      "Migration timing data used to calibrate visual survey scheduling in subsequent years",
      "Results contributed to USFWS Species Status Assessment habitat use analysis"
    ],
    tags: ["PIT tagging","spawning","migration","kelsey","adobe","individual tracking","2017"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15244"
  },
  {
    title: "Clear Lake Hitch PIT Tagging Study at Kelsey and Adobe Creeks: 2016",
    year: 2016,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Third year of PIT tagging program tracking individual hitch movement between Clear Lake and spawning tributaries at Kelsey and Adobe creeks.",
    takeaways: [
      "Continued individual-level migration timing data for Kelsey and Adobe populations",
      "Adobe Creek most-used spawning tributary in 2016 visual surveys. PIT data provided supporting movement context",
      "Multi-year recaptures beginning to show repeat spawners and life history data"
    ],
    tags: ["PIT tagging","spawning","migration","kelsey","adobe","2016"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15245"
  },
  {
    title: "Clear Lake Hitch PIT Tagging Study at Kelsey and Adobe Creeks: 2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Second year of PIT tagging at Kelsey and Adobe creeks. Recapture data beginning to reveal multi-year migration patterns and individual site fidelity.",
    takeaways: [
      "Second-year recaptures providing multi-year migration pattern data",
      "Site fidelity patterns emerging, individual hitch showing repeated use of same tributaries",
      "Concurrent aging study published same year added life history context"
    ],
    tags: ["PIT tagging","spawning","migration","kelsey","adobe","2015"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15246"
  },
  {
    title: "Clear Lake Hitch PIT Tagging Study at Kelsey and Adobe Creeks: 2014",
    year: 2014,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "First year of the PIT tagging program at Kelsey and Adobe creeks, launched in the same year the hitch received state threatened status. Established baseline migration timing and detection protocols.",
    takeaways: [
      "Program launch coinciding with 2014 CESA threatened listing",
      "First systematic individual-level movement tracking for Clear Lake hitch",
      "Established antenna placement protocols at Kelsey and Adobe",
      "Concurrent fish rescue at Adobe and Cooper Creek documented same season"
    ],
    tags: ["PIT tagging","spawning","migration","kelsey","adobe","baseline","2014"],
    locations: ["kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15247"
  },

  /* ─────────────────────────────────────────
     CDFW: FISH RESCUES
  ───────────────────────────────────────── */
  {
    title: "Clear Lake Hitch Fish Rescue: Adobe Creek 2022",
    year: 2022,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Emergency fish rescue operation at Adobe Creek during the 2022 drought-crisis spawning season. Hitch stranded in isolated pools were relocated to safe water.",
    takeaways: [
      "Drought conditions in 2022 caused Adobe Creek to disconnect before juveniles could emigrate to the lake",
      "Rescue teams relocated stranded hitch from isolated pools to Clear Lake",
      "Permits required for all rescue operations. LCWPD Hitch Rescue Team coordinates response",
      "Adobe Creek remains one of the most important spawning tributaries despite recurring connectivity issues"
    ],
    tags: ["fish rescue","adobe","drought","stranded hitch","2022","emergency"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15248"
  },
  {
    title: "Clear Lake Hitch Fish Rescue: Thompson Creek 2019",
    year: 2019,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish rescue operation at Thompson Creek during the 2019 spawning season. Thompson Creek joins Manning Creek upstream and has been confirmed for adult hitch in CDFW 2024 to 2025 surveys.",
    takeaways: [
      "Thompson Creek stranding event in 2019, hitch relocated before mortality",
      "Thompson Creek confirmed active spawning tributary in subsequent 2024 to 2025 CDFW surveys",
      "Stranding events highlight the vulnerability of hitch in short, low-flow tributaries",
      "Call (707) 263-2344 to report stranded hitch. Permits required for rescue operations"
    ],
    tags: ["fish rescue","thompson","stranded hitch","2019"],
    locations: ["thompson","manning"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15249"
  },
  {
    title: "Clear Lake Hitch Fish Rescue: Cole Creek 2018",
    year: 2018,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish rescue at Cole Creek during the 2018 season. Cole Creek flows into Clear Lake adjacent to Kelsey Creek and is the focus of an active 1.55-mile habitat restoration project.",
    takeaways: [
      "Cole Creek stranding event in 2018 despite an otherwise average rainfall year",
      "Cole Creek Restoration Project (1.55 mi, funded) aims to prevent future rescue events by improving flow continuity",
      "2024 CDFW survey found Cole Creek dry downstream, no hitch observed",
      "Adjacent to Kelsey Creek. Improving Cole increases overall south-shore spawning capacity"
    ],
    tags: ["fish rescue","cole","stranded hitch","2018","restoration"],
    locations: ["cole"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15250"
  },
  {
    title: "Clear Lake Hitch Fish Rescue: Cole Creek 2016",
    year: 2016,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish rescue at Cole Creek during the 2016 spawning season, two years prior to the 2018 rescue at the same location, suggesting recurring stranding risk on this tributary.",
    takeaways: [
      "Second documented stranding event at Cole Creek within a 3-year window (2016, 2018)",
      "Recurring stranding pattern at Cole strengthens case for Cole Creek Restoration Project",
      "Low-flow conditions in Cole Creek are partly attributed to agricultural diversions upstream"
    ],
    tags: ["fish rescue","cole","stranded hitch","2016"],
    locations: ["cole"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15251"
  },
  {
    title: "Clear Lake Hitch Fish Rescue: Adobe and Cooper Creek 2014",
    year: 2014,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish rescue at both Adobe Creek and Cooper Creek during the first year of the CESA-listed period (2014). Simultaneous rescues at two tributaries in the same season.",
    takeaways: [
      "Earliest year in documented rescue record, same year as CESA threatened listing",
      "Adobe and Cooper creeks both required rescue in the same season",
      "Robinson Rancheria Pomo Indians have participated in rescue operations at Cooper and adjacent creeks",
      "Establishes a long baseline of stranding risk at Adobe going back over a decade"
    ],
    tags: ["fish rescue","adobe","cooper","stranded hitch","2014"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15252"
  },

  /* ───────────────────────────────���─────────
     CDFW: GENERAL FISH SURVEYS
  ───────────────────────────────────────── */
  {
    title: "General Fish Survey: Clear Lake 2025",
    year: 2025,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Broad-based fish assemblage survey of Clear Lake covering native and introduced species. Provides current-year context for the hitch's competitive and predation environment.",
    takeaways: [
      "Documents current fish assemblage including non-native species composition",
      "Combined with USGS gillnet data provides most complete picture of the lake's fish community in 2025",
      "Relevant for understanding hitch habitat availability and invasive species pressure"
    ],
    tags: ["fish assemblage","general survey","Clear Lake","native species","invasive species","2025"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15221"
  },
  {
    title: "General Fish Survey: Clear Lake 2023",
    year: 2023,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish assemblage survey of Clear Lake conducted in the same year as the record 2,548 spawner count. Documents species composition during a recovery year after drought.",
    takeaways: [
      "Fish community survey coinciding with record 2023 spawning season",
      "Provides species composition baseline for comparison with 2025 conditions",
      "Non-native species abundance and distribution documented"
    ],
    tags: ["fish assemblage","general survey","Clear Lake","2023"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15253"
  },
  {
    title: "General Fish Survey: Clear Lake 2008",
    year: 2008,
    source: "California Department of Fish and Wildlife",
    agency: "CDFW",
    summary: "Historical fish assemblage survey providing a pre-modern-monitoring-program baseline for species composition in Clear Lake. Useful for long-term comparisons with current assemblage data.",
    takeaways: [
      "Pre-2014 listing baseline for Clear Lake fish assemblage",
      "Documents species composition before the most severe recent hitch declines",
      "Useful for measuring 15+ year change in assemblage structure"
    ],
    tags: ["fish assemblage","general survey","Clear Lake","historical","baseline","2008"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15254"
  },
  {
    title: "General Fish Survey: Highland Springs Reservoir 2025",
    year: 2025,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish survey of Highland Springs Reservoir, which is hydraulically connected to Adobe Creek, one of the most important Clear Lake hitch spawning tributaries.",
    takeaways: [
      "Highland Springs Reservoir feeds into the Adobe Creek drainage",
      "Non-native species present in the reservoir may move downstream into hitch spawning habitat",
      "Survey provides context for water quality and species pressure entering Adobe Creek"
    ],
    tags: ["general survey","highland springs","adobe","reservoir","2025"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15479"
  },
  {
    title: "General Fish Survey: Highland Springs Reservoir 2024",
    year: 2024,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish survey of Highland Springs Reservoir in 2024, providing species composition data for the Adobe Creek tributary system.",
    takeaways: [
      "2024 baseline for Highland Springs fish assemblage",
      "Reservoir survey compared with 2015 and 2025 data for trend analysis",
      "Relevant for understanding invasive species pathways into Adobe Creek"
    ],
    tags: ["general survey","highland springs","adobe","reservoir","2024"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15263"
  },
  {
    title: "General Fish Survey: Highland Springs Reservoir 2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Baseline fish survey of Highland Springs Reservoir from 2015, part of the broader first wave of tributary and reservoir assessments following the 2014 CESA listing.",
    takeaways: [
      "Earliest survey in the Highland Springs monitoring record",
      "Provides 10-year baseline for comparison with 2024 and 2025 surveys",
      "Part of post-listing tributary system assessment effort"
    ],
    tags: ["general survey","highland springs","adobe","reservoir","baseline","2015"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15255"
  },
  {
    title: "General Fish Survey: Tule Lake 2024",
    year: 2024,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish survey of Tule Lake, located northwest of Clear Lake in the Cold Creek drainage. Tule Lake is historically connected to Clear Lake through the Cold Creek to Scotts Creek corridor, which was rerouted by geological activity. Relevant for understanding potential CLH refugia.",
    takeaways: [
      "Tule Lake sits in the historic drainage corridor connecting Clear Lake to the Russian River",
      "Scotts Creek intermittently connects the Blue Lakes to Tule Lake system to Clear Lake in wet years",
      "Survey assesses whether CLH are present in this isolated waterbody",
      "Part of ongoing USGS/CDFW effort to understand CLH distribution across the entire watershed"
    ],
    tags: ["general survey","tule lake","distribution","refugia","cold creek","2024"],
    locations: ["scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15565"
  },
  {
    title: "General Fish Survey: Lower Blue Lake 2024",
    year: 2024,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish survey of Lower Blue Lake conducted alongside the 2024 USGS gillnet study. No CLH were detected in either survey, consistent with 2015 results and the lack of known translocation events into Lower Blue Lake.",
    takeaways: [
      "No CLH detected in Lower Blue Lake in 2024, consistent with 2015 CDFW and 2024 USGS results",
      "Lower Blue Lake is intermittently connected to Clear Lake via Scotts Creek in wet years",
      "CLH rescues from Cooper Creek (2022) and Middle/Scotts Creeks (2023) by Robinson Rancheria deposited fish into Upper Blue Lake, not Lower",
      "Survey contributes to USGS distribution study published December 2025"
    ],
    tags: ["general survey","lower blue lake","distribution","2024"],
    locations: ["scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15264"
  },
  {
    title: "General Fish Survey: Lower Blue Lake 2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Historical baseline survey of Lower Blue Lake from 2015. No CLH were detected, establishing the long-term absence of hitch in this waterbody prior to any translocation events.",
    takeaways: [
      "No CLH detected in 2015, establishes 10-year absence baseline confirmed by 2024 surveys",
      "Pre-dates the 2022 to 2023 translocation events into Upper Blue Lake",
      "Lower Blue Lake has no confirmed natural CLH population"
    ],
    tags: ["general survey","lower blue lake","distribution","baseline","2015"],
    locations: ["scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15256"
  },
  {
    title: "General Fish Survey: Upper Blue Lake 2022",
    year: 2022,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Fish survey of Upper Blue Lake, conducted the same year Robinson Rancheria rescued and translocated 295 CLH from Cooper Creek into Upper Blue Lake. Upper Blue Lake is connected to Lower Blue Lake by a seasonally inundated creek.",
    takeaways: [
      "2022 translocation: Robinson Rancheria deposited 295 rescued hitch from Cooper Creek into Upper Blue Lake",
      "Upper Blue Lake is 10 km northwest of Clear Lake and intermittently connected via the Blue Lakes to Scotts Creek corridor",
      "Survey assesses survival and distribution of translocated fish",
      "Thurston Lake (to the east) is the primary confirmed isolated refugia population"
    ],
    tags: ["general survey","upper blue lake","translocation","robinson rancheria","refugia","2022"],
    locations: ["scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15265"
  },

  /* ─────────────────────────────────────────
     CDFW: OTHER DOCUMENTS
  ───────────────────────────────────────── */
  {
    title: "Clear Lake Hitch Aging Survey at Clear Lake: 2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Age-structure analysis of the Clear Lake hitch population using otolith and scale aging methods. Provides foundational life history data (age distribution, growth rates, and cohort composition) for the population at the start of the modern monitoring era.",
    takeaways: [
      "Documents age structure (up to 6 years) and cohort composition of the in-lake population",
      "Growth rate and longevity data used in population models and the USFWS Species Status Assessment",
      "Concurrent with PIT tagging study at Kelsey and Adobe. Combined data provide individual life history and population-level structure",
      "Published same year as post-listing baseline surveys across multiple waterbodies"
    ],
    tags: ["aging","life history","otolith","population structure","2015","CDFW"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15257"
  },
  {
    title: "Fish Observations at Adobe Creek and Adobe Reservoir: 2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Systematic fish observations at Adobe Creek and adjacent Adobe Reservoir from the first year after CESA listing. Provides baseline species composition, hitch presence and abundance, and documents the relationship between reservoir conditions and downstream spawning habitat.",
    takeaways: [
      "Adobe Creek is historically one of the two most important CLH spawning tributaries",
      "Reservoir observation provides context for potential fish species moving between reservoir and spawning reach",
      "Established as part of a comprehensive post-listing baseline assessment",
      "Adobe Creek most-used spawning tributary in 2016, 2018, 2022, 2023, and 2025"
    ],
    tags: ["adobe","fish observations","reservoir","spawning","baseline","2015"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15258"
  },
  {
    title: "Gillnet Survey at Adobe Reservoir: 2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Gillnet survey of Adobe Reservoir documenting species present and relative abundance. Relevant for assessing non-native species that could potentially move downstream into Adobe Creek spawning habitat.",
    takeaways: [
      "Quantitative gillnet sampling of Adobe Reservoir for species composition",
      "Non-native species in the reservoir represent potential downstream threat vector",
      "Adobe Reservoir feeds into one of the most productive CLH spawning reaches on the south shore",
      "Part of post-listing comprehensive baseline assessment"
    ],
    tags: ["gillnet","adobe reservoir","invasive species","2015","fish assemblage"],
    locations: ["adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15259"
  },
  {
    title: "Clear Lake Fishery and Habitat Evaluation: 2014-2015",
    year: 2015,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Broad evaluation of Clear Lake's fishery and physical habitat conditions spanning 2014 to 2015. Assesses shoreline conditions, aquatic vegetation, dissolved oxygen, temperature stratification, and fish community structure across the lake.",
    takeaways: [
      "Comprehensive habitat condition baseline for Clear Lake immediately post-CESA listing",
      "Documents shoreline development impacts, wetland loss, and water quality conditions",
      "Identifies spatial heterogeneity in habitat quality across Upper Arm, Oaks Arm, and Lower Arm",
      "Used in combination with USGS DO habitat study to map hitch-accessible vs. hypoxic zones"
    ],
    tags: ["habitat","Clear Lake","fishery evaluation","water quality","shoreline","2014","2015"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15266"
  },
  {
    title: "Clear Lake Hitch Spawning Survey: 2014",
    year: 2014,
    source: "California Department of Fish and Wildlife, B. Ewing",
    agency: "CDFW",
    summary: "Dedicated spawning survey from the year of CESA listing, providing the formal observational baseline for the modern conservation era. Documents 1,119 adult spawners.",
    takeaways: [
      "1,119 adult hitch observed, first CESA-era spawner count",
      "Establishes the modern visual survey baseline alongside PIT tagging program launch",
      "Concurrent with Adobe and Cooper Creek fish rescue operations",
      "Results directly informed the 2014 CDFW status review and listing determination"
    ],
    tags: ["spawning","population","baseline","CESA","2014"],
    locations: ["adobe","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15267"
  },

  /* ─────────────────────────────────────────
     USGS
  ───────────────────────────────────────── */
  {
    title: "Status of Clear Lake Hitch in Lower Blue Lake, Lake County, California: 2024",
    year: 2025,
    source: "USGS California Water Science Center, Buxton, Wulff, Violette, Palm, Young & Feyrer, California Fish and Wildlife Journal 111:e20",
    agency: "USGS",
    summary: "Peer-reviewed study using standardized gillnet methodology to determine whether CLH are present in Lower Blue Lake, a historically connected but geologically isolated waterbody northwest of Clear Lake. No hitch were detected in 49 gillnet deployments in October 2024.",
    takeaways: [
      "No CLH detected in 49 gillnet deployments across all areas of Lower Blue Lake in October 2024",
      "Lower Blue Lake is approximately 10 km northwest of Clear Lake, intermittently connected via Scotts Creek in wet years",
      "Consistent with 2015 CDFW survey, no known natural CLH population in Lower Blue Lake",
      "Robinson Rancheria translocated rescued hitch into Upper Blue Lake (not Lower) from Cooper Creek (2022) and Scotts/Middle Creeks (2023)",
      "Geological history: Clear Lake originally drained westward through Cold Creek to the Russian River. The Blue Lakes are remnants of this ancient drainage corridor"
    ],
    tags: ["lower blue lake","distribution","gillnet","USGS","refugia","2024","no detection"],
    locations: ["scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15594"
  },
  {
    title: "Status and Trends of Clear Lake Hitch in Clear Lake: 2017-2023",
    year: 2025,
    source: "U.S. Geological Survey (USGS), Open-File Report 2025-1018, Feyrer, Young, Huntsman et al.",
    agency: "USGS",
    summary: "The most comprehensive recent assessment of Clear Lake fish populations. Documents a 96% decline in hitch relative abundance between 2017 and 2022 based on six years of standardized gillnet surveys. Captures 986 individual hitch across 1,529 gillnet deployments.",
    takeaways: [
      "96% decline in hitch relative abundance from 2017 to 2022, the most quantified measure of the collapse",
      "986 individual hitch captured across 1,529 gillnet deployments. Population is sparse; hitch absent from 89 to 93% of individual sets",
      "Non-native species now dominate: threadfin shad, Mississippi silverside, and largemouth bass assemblages expanded substantially",
      "Dissolved oxygen below 2 mg/L confirmed as primary habitat exclusion factor. Hypoxic zones expanded to 16% of lake bottom in 2017",
      "Power analysis: 4 to 7 annual survey days sufficient for 80% confidence in detecting 25% abundance change",
      "Tribal monitoring began in 2022: Robinson Rancheria, Habematolel Pomo, Big Valley Rancheria, and Elem Indian Colony all participated"
    ],
    tags: ["population","gillnet survey","decline","USGS","invasive species","dissolved oxygen","tribal collaboration","methodology","abundance index"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15260"
  },
  {
    title: "Clear Lake Hitch Strontium Isotopes: Identifying Spawning and Rearing Tributaries, 2019",
    year: 2019,
    source: "USGS California Water Science Center, Feyrer, Whitman, Young & Johnson, Marine and Freshwater Research",
    agency: "USGS",
    summary: "Peer-reviewed study using otolith strontium isotope ratios (⁸⁷Sr/⁸⁶Sr) to trace which tributaries adult hitch recruit from, and how long juveniles spend in natal streams before emigrating to Clear Lake. The isoscape differentiated Clear Lake from 8 of 10 key tributaries.",
    takeaways: [
      "Strontium isotope isoscape successfully differentiated Clear Lake from 8 of 10 key tributaries, all 5 isotope groups correctly classified",
      "All five isotope groups (tributary-origin clusters) contributed to the adult lake population. No single tributary dominated recruitment",
      "Juvenile emigration from natal streams to Clear Lake ranged 11 to 152 days (mean 43 days), longer residency in more permanent streams",
      "Positively associates natal habitat permanency with time spent before lake emigration. Ephemeral stream juveniles emigrate faster under threat of drying",
      "Identifies which tributaries are most productive for actual fish recruitment (not just spawning presence), critical for prioritizing restoration investment"
    ],
    tags: ["strontium isotopes","otolith","natal origins","spawning","recruitment","migration","habitat prioritization","USGS"],
    locations: ["kelsey","adobe","forbes","manning","seigler_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15268"
  },
  {
    title: "Dissolved Oxygen Controls Summer Habitat of Clear Lake Hitch: 2019",
    year: 2019,
    source: "USGS California Water Science Center, Feyrer, Young, Patton & Ayers, Ecology of Freshwater Fish 29:188-196",
    agency: "USGS",
    summary: "The first in-lake habitat use study for CLH using systematic gillnet sampling. Found dissolved oxygen was the dominant driver of hitch spatial distribution, fish strongly avoided hypoxic water below 2 mg/L, which excluded them from large portions of the lake.",
    takeaways: [
      "Dissolved oxygen below 2 mg/L was the most important habitat exclusion variable",
      "In 2017, ~16% of the lake bottom was hypoxic, directly compressing available hitch habitat",
      "Juveniles concentrated nearshore; adults more broadly distributed, suggests ontogenetic habitat shift tied to predation avoidance",
      "Improving dissolved oxygen levels in Clear Lake is one of the highest-leverage interventions for hitch survival",
      "Cyanobacterial HABs are a primary driver of hypoxia. The HAB and habitat crises are directly linked"
    ],
    tags: ["dissolved oxygen","hypoxia","habitat","in-lake","USGS","HABs","water quality","juveniles"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15261"
  },

  /* ─────────────────────────────────────────
     OTHER DOCUMENTS
  ───────────────────────────────────────── */
  {
    title: "The Native and Introduced Fishes of Clear Lake: A Review of the Past to Assist with Decisions of the Future",
    year: 2013,
    source: "UC Davis, California Fish and Game 99(1):7-41, Thompson, Giusti, Weber & Keiffer",
    agency: "UC Davis",
    summary: "Comprehensive synthesis of Clear Lake's fish community history from the 1870s to present. Correlates native species declines with the timing of human impacts including 25 non-native fish introductions, habitat alteration, mercury mining, and water diversions over 150 years.",
    takeaways: [
      "Compiled the first complete chronology of all fish introductions and native species losses at Clear Lake since 1873",
      "14 native species documented by the 1870s; 25 non-native species introduced since, 21 still established",
      "Four native species extinct or extirpated: thicktail chub (1938), Clear Lake splittail (1969), hardhead (~1894), Pacific lamprey (~1894)",
      "Mississippi silverside introduction in 1967 (originally to control Clear Lake gnats) quickly became the dominant species and now competes directly with larval hitch for zooplankton",
      "Six priority research needs proposed including hitch-bass interaction studies, population dynamics modeling, and watershed hydrology under climate change"
    ],
    tags: ["fish community","history","invasive species","extinction","native species","Clear Lake gnat","silverside","carp","introduction chronology"],
    locations: ["lake","kelsey","adobe","seigler_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15270"
  },
  {
    title: "Clear Lake Hitch Barrier Report: 2006",
    year: 2006,
    source: "McGinnis and Associates LLC, Dr. Dietrick McGinnis, Max Montgomery & Rick Ringelberg, Prepared for Robinson Rancheria and Scotts Valley Rancheria",
    agency: "Tribal",
    summary: "Fish passage reconnaissance conducted April 25, 2006 on Middle Creek, Clover Creek bypass, and Kelsey Creek near Main Street. Identified significant passage barriers blocking hitch migration and assessed restoration potential using CDFG protocols.",
    takeaways: [
      "Rancheria Road bridge apron and recently constructed rock weirs on Middle Creek identified as significant migration barriers",
      "Middle Creek assessed as 'ideal candidate for fish passage remediation', lower reaches show safe passage potential, sufficient riparian cover, and appropriate spawning gravels",
      "Kelsey Creek Main Street barrier identified. The funded project to replace the Main Street fish ladder, which has not started, is a direct descendant of this 2006 assessment",
      "Clover Creek bypass also assessed, now an active CLH spawning site documented in 2025 Community Science survey",
      "References the Clear Lake splittail as a prior local extinction caused by passage barrier impacts, used as justification for urgency"
    ],
    tags: ["barriers","fish passage","Middle Creek","Kelsey Creek","Clover Creek","restoration","tribal","2006","passage barriers"],
    locations: ["kelsey","scotts_sys","cole"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15271"
  },

  /* ─────────────────────────────────────────
     RESEARCH ARTICLES AND HISTORICAL REPORTS
  ───────────────────────────────────────── */
  {
    title: "Instream Flow Evaluation: Clear Lake Hitch Passage in Tributaries of the Clear Lake Watershed, Lake County",
    year: 2026,
    source: "California Department of Fish and Wildlife, Stream Evaluation Report 2026-01 (May 2026)",
    agency: "CDFW",
    summary: "CDFW modeled how much water six spawning tributaries need for hitch to swim through their shallowest sections. The study was required by Executive Order N-5-23 and is meant to inform water management decisions in the watershed.",
    takeaways: [
      "Minimum passage flows ranged from 27 cubic feet per second (cfs) in Manning Creek to 140 cfs in upper Scotts Creek",
      "Upstream migration needs: Adobe 52 cfs, Cole 32 cfs, Kelsey 70 cfs, Manning 27 cfs, Middle 90 cfs, Scotts 140 cfs",
      "Lower flows were set for the downstream return on the four longest creeks: Adobe 36 cfs, Kelsey 32 cfs, Middle 61 cfs, Scotts 47 cfs",
      "A debris barrier on Cole Creek would have raised its passage flow from 32 to 90 cfs if it had not been cleared in December 2025",
      "These flows may not occur naturally every year, but CDFW says they should be prioritized for protection when they do"
    ],
    tags: ["streamflow","fish passage","barriers","habitat","spawning","tributaries","CDFW"],
    locations: ["adobe","cole","kelsey","manning","scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17431"
  },
  {
    title: "Summary of the 2026 Clear Lake Hitch Survey on Clear Lake",
    year: 2026,
    source: "California Department of Fish and Wildlife, Ben Ewing (July 2026)",
    agency: "CDFW",
    summary: "CDFW's in-lake mark-recapture survey ran from March 9 to May 21, 2026, at Holiday Harbor, Konocti Casino Harbor, Clear Lake State Park, and Soda Bay. Crews collected 2,957 hitch, the most in the eight years of the survey.",
    takeaways: [
      "2,957 hitch collected in 2026, compared with 2,776 in 2025, 969 in 2024, and 184 in 2019",
      "Catch by site: Konocti Casino Harbor 1,477, Holiday Harbor 1,189, Clear Lake State Park 291, Soda Bay 0",
      "The two relative population estimates for the sampled sites were about 332,000 and 305,000 fish, both lower than in 2025",
      "Only 11 marked fish were recaptured, so the margins of error are wide and the true number could be quite different",
      "A fourth straight year of full lake levels made the shoreline easier to sample and may have raised the count"
    ],
    tags: ["population","mark-recapture","in-lake","abundance estimate","electrofishing","CDFW"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17285"
  },
  {
    title: "Eye Lenses Reveal Ontogenetic Trophic and Habitat Shifts in an Imperiled Fish, Clear Lake Hitch (Lavinia exilicauda chi)",
    year: 2021,
    source: "Young, Larwood, Clause, Bell-Tilcock, Whitman, Johnson & Feyrer, Canadian Journal of Fisheries and Aquatic Sciences 79(1)",
    agency: "USGS",
    summary: "A fish's eye lens grows in layers that keep a chemical record of what it ate. Researchers read those layers to trace how hitch change their diet and habitat over their lives.",
    takeaways: [
      "Diet shifts lined up with moves between three habitats: tributary streams, the shallow nearshore lake, and the open lake",
      "Each habitat plays a different role: streams for spawning, the nearshore for rearing, and open water for growth",
      "The method can help show which habitats matter at each life stage, which is useful for managing the species"
    ],
    tags: ["life history","diet","stable isotopes","habitat","juveniles","USGS"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17893"
  },
  {
    title: "First Record of Pughead Deformity in the Threatened Clear Lake Hitch",
    year: 2020,
    source: "Kathan, Young & Feyrer, California Fish and Wildlife 106(2):186-190",
    agency: "USGS",
    summary: "USGS biologists describe two hitch from the Upper Arm of Clear Lake, caught in 2017 and 2019, with a skull deformity called pugheadedness: a steep forehead, bulging eyes, and a shortened upper jaw.",
    takeaways: [
      "2 of 644 hitch examined over three years had the deformity, about 0.3 percent",
      "The 2017 fish was well underweight for its length, while the 2019 fish was close to normal",
      "No cause was identified. The authors note that pollution, low oxygen, and high water temperatures have been linked to deformities in other fish",
      "More sampling is needed to know how common the condition is"
    ],
    tags: ["deformity","fish health","water quality","mercury","dissolved oxygen","USGS"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17894"
  },
  {
    title: "Observations of the Spawning Ecology of the Imperiled Clear Lake Hitch",
    year: 2019,
    source: "Frederick Feyrer, California Fish and Game 105(4):225-232",
    agency: "USGS",
    summary: "A detailed description of hitch spawning and resting in Kelsey Creek on April 1, 2018, recorded from a bridge and with an underwater camera.",
    takeaways: [
      "Spawning took place in a shallow run about 0.25 m deep, over clean gravel and cobble, at an average water temperature of 13°C",
      "Groups of 2 to 6 fish spawned in short bursts, with one or more males alongside each female",
      "Eggs sank quickly into gaps between the rocks",
      "Fish that were not spawning rested in schools in slower pools and along the margins",
      "Spawning in very shallow water as flows drop puts eggs and young at risk of drying out or stranding"
    ],
    tags: ["spawning","habitat","behavior","kelsey","USGS"],
    locations: ["kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17430"
  },
  {
    title: "Using the Distinct Population Segment (DPS) Concept to Protect Fishes with Low Levels of Genomic Differentiation: Conservation of an Endemic Minnow (Hitch)",
    year: 2019,
    source: "Baumsteiger, Young & Moyle, Transactions of the American Fisheries Society 148(2):406-416",
    summary: "A genetic study of California's three hitch subspecies (Sacramento, Monterey, and Clear Lake) and whether the Clear Lake hitch can qualify for federal protection when the genetic differences are small.",
    takeaways: [
      "Genomic data showed separate populations but only weak support for calling them subspecies",
      "The authors conclude all three still qualify as distinct population segments, a category the federal Endangered Species Act can protect",
      "Their reasons include long isolation, physical differences, the value of genetic diversity, and high cultural value"
    ],
    tags: ["genetics","taxonomy","federal listing","ESA","conservation"],
    locations: ["lake"],
    url: "https://academic.oup.com/tafs/article-abstract/148/2/406/7819447?redirectedFrom=fulltext",
    links: [
      { label: "View abstract", url: "https://academic.oup.com/tafs/article-abstract/148/2/406/7819447?redirectedFrom=fulltext" }
    ]
  },
  {
    title: "Clear Lake Hitch Barrier Assessment Monitoring: Spring 2016",
    year: 2016,
    source: "California Department of Fish and Wildlife, Ben Ewing",
    agency: "CDFW",
    summary: "CDFW and volunteers from the Robinson and Big Valley Rancherias checked 11 stream crossings and structures between March 3 and April 27, 2016, for obstacles to migrating hitch.",
    takeaways: [
      "About 30 hitch were seen above the culvert on Alley Creek at Sam Alley Ridge Road, where there was no barrier",
      "A barrier was found on Seigler Canyon Creek near Highways 29 and 53, where the channel is narrow and steep",
      "Possible barriers were noted on Lyons, Scotts, and Clover creeks",
      "The Kelsey Creek fish ladder at Main Street was likely not being used because of the large drop at its lower end"
    ],
    tags: ["barriers","fish passage","kelsey","tributaries","tribal collaboration","CDFW"],
    locations: ["kelsey","scotts_sys","seigler_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18083"
  },
  {
    title: "Spatiotemporal Trends in Fish Mercury from a Mine-Dominated Ecosystem: Clear Lake, California",
    year: 2008,
    source: "Suchanek et al., Ecological Applications 18(8 Supplement)",
    summary: "A long-term study of mercury in Clear Lake fish and its connection to the Sulphur Bank Mercury Mine, a federal Superfund site. It focused on silversides, carp, channel catfish, and largemouth bass, not hitch.",
    takeaways: [
      "Mercury in silversides and bass fell with distance from the mine, which points to the mine as a source",
      "Levels in fish had not dropped significantly in the 12 years after the 1992 cleanup work",
      "Some largemouth bass exceeded all of the national health guidelines the authors compared",
      "11 of 18 fish species surveyed were less abundant closer to the mine"
    ],
    tags: ["mercury","water quality","contaminants","Sulphur Bank Mine"],
    locations: ["lake"],
    url: "https://esajournals.onlinelibrary.wiley.com/doi/10.1890/06-1900.1",
    links: [
      { label: "View abstract", url: "https://esajournals.onlinelibrary.wiley.com/doi/10.1890/06-1900.1" }
    ]
  },
  {
    title: "Early Life Stages and Life Histories of Cyprinid Fish in the Sacramento-San Joaquin Delta, California: with Emphasis on Spawning by Splittail, Pogonichthys macrolepidotus",
    year: 2007,
    source: "Wang & Reyes, U.S. Bureau of Reclamation, Tracy Fish Facility Studies Volume 32 (April 2007)",
    agency: "Bureau of Reclamation",
    summary: "An identification guide to the eggs, larvae, and juveniles of minnow species in the Sacramento-San Joaquin Delta and Suisun Bay. Hitch is one of the species covered.",
    takeaways: [
      "Pages 38 to 41 cover hitch spawning, eggs, larvae, juveniles, and life history, with detailed drawings and photographs of early life stages",
      "Includes three identification keys for young minnows in the Delta: newly hatched to early larvae, late larvae to prejuveniles, and early juveniles",
      "Also covers goldfish, red shiner, common carp, California roach, hardhead, golden shiner, Sacramento blackfish, fathead minnow, splittail, and Sacramento pikeminnow",
      "Describes hitch as a species, not the Clear Lake subspecies specifically"
    ],
    tags: ["life history","larvae","juveniles","identification","splittail"],
    url: "https://calisphere.org/item/ark:/86086/n21g0kzp/"
  },
  {
    title: "Swimming Performances of Four California Stream Fishes: Temperature Effects",
    year: 2000,
    source: "Myrick & Cech, Environmental Biology of Fishes 58",
    agency: "UC Davis",
    summary: "A laboratory comparison of how fast hitch, hardhead, Sacramento pikeminnow, and Sacramento sucker can swim at 10, 15, and 20°C.",
    takeaways: [
      "Hitch swam slower in cold water (10°C) than in warm water (20°C)",
      "At 20°C, hitch were about 11 percent faster than the other three species",
      "The authors recommend that water moving toward diversions not exceed 0.3 meters per second where hitch 20 to 30 cm long are present"
    ],
    tags: ["swimming performance","temperature","water diversions","fish passage"],
    url: "https://link.springer.com/article/10.1023/A:1007649931414",
    links: [
      { label: "View abstract", url: "https://link.springer.com/article/10.1023/A:1007649931414" }
    ]
  },
  {
    title: "Biological Monitoring for Mercury within a Community with Soil and Fish Contamination",
    year: 1997,
    source: "Harnly et al., Environmental Health Perspectives 105(4):424-429",
    summary: "A public health study of mercury exposure among tribal members living next to the inactive Sulphur Bank Mercury Mine at Clear Lake. It looked at people, not at hitch.",
    takeaways: [
      "Urine tests were at background levels, so exposure from soil and dust was not substantial",
      "Organic mercury in blood averaged 15.6 micrograms per liter, compared with about 2 in people who do not eat fish",
      "Blood mercury rose with the amount of fish eaten",
      "The authors call for protective public health efforts for this and similar communities"
    ],
    tags: ["mercury","public health","tribal","water quality","contaminants","Sulphur Bank Mine"],
    locations: ["lake"],
    url: "https://pubs.acs.org/evhpaz/article-pdf/105/4/424/66044990/ehp.97105424.pdf"
  },
  {
    title: "Clear Lake Electrofishing Survey, April 2, 1987",
    year: 1987,
    source: "California Department of Fish and Game, John Emig (memorandum dated May 20, 1988)",
    agency: "CDFW",
    summary: "A one-evening boat electrofishing survey meant to assess black crappie. Wind limited it to protected water at Clearlake Oaks and Rattlesnake Island.",
    takeaways: [
      "Hitch were the most numerous fish counted at both stations where all species were tallied",
      "39 hitch were caught in the Clearlake Oaks channels and 13 at Rattlesnake Island",
      "Hitch measured 146 to 394 mm in fork length",
      "Threadfin shad were the most abundant fish overall but were not counted. Only one black crappie was caught"
    ],
    tags: ["general survey","electrofishing","in-lake","historical","CDFW"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18229"
  },
  {
    title: "Hybridization between Hitch, Lavinia exilicauda, and Sacramento Blackfish, Orthodon microlepidotus, in San Luis Reservoir, California",
    year: 1981,
    source: "Moyle & Massingill, California Fish and Game 67(3):196-198",
    summary: "The first report of adult crosses between hitch and Sacramento blackfish. Commercial fishermen noticed them in their catch at San Luis Reservoir in Merced County.",
    takeaways: [
      "Six hybrids caught in February 1977 were compared with nine hitch and nine blackfish",
      "The hybrids fell between the two parent species in most body measurements",
      "Their reproductive organs were small or malformed, so they were presumed unable to reproduce",
      "The crosses probably came from eggs and milt mixing by accident where both species spawn"
    ],
    tags: ["hybridization","Sacramento blackfish","taxonomy","historical"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18114"
  },
  {
    title: "Aspects of the Ecology of the Hitch, Lavinia exilicauda (Cyprinidae), a Persistent Native Cyprinid in Clear Lake, California",
    year: 1980,
    source: "Geary & Moyle, The Southwestern Naturalist",
    agency: "UC Davis",
    summary: "This study looked at whether hitch growth, diet, or egg production changed after Mississippi silversides, a competing plankton-eater, became established in Clear Lake.",
    takeaways: [
      "No changes were found after the silversides arrived",
      "Hitch seem to avoid competing with silversides by living in open water after their earliest life stages",
      "Egg counts were considerably lower than the earlier published estimate of 112,000 per female",
      "Hitch was one of only four of the lake's 12 native fish species still present in large numbers"
    ],
    tags: ["life history","diet","fecundity","silverside","invasive species","historical"],
    locations: ["lake"],
    url: "https://www.jstor.org/stable/3670695?origin=crossref",
    links: [
      { label: "View abstract", url: "https://www.jstor.org/stable/3670695?origin=crossref" }
    ]
  },
  {
    title: "Early Development of the Hitch, Lavinia exilicauda, of Clear Lake, California",
    year: 1965,
    source: "Camm Swift, California Fish and Game 51(2):74-80",
    summary: "The first detailed description of hitch development from egg to juvenile, with drawings. The eggs came from hitch spawning in Clear Lake tributaries in 1962 and 1963.",
    takeaways: [
      "Fertilized eggs are pale yellow, 2 to 2.25 mm across, and do not stick to surfaces",
      "At about 62°F, eggs hatched in 7 days and the young swam freely at 14 days",
      "That was faster than the 10 and 20 days estimated in 1948",
      "A large dark spot at the base of the tail sets young hitch apart from the young of most other minnows"
    ],
    tags: ["life history","larvae","eggs","spawning","identification","historical"],
    locations: ["seigler_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18082"
  },
  {
    title: "Commercial Freshwater Fisheries of California",
    year: 1963,
    source: "Sterling P. Davis, California Fish and Game 49(2)",
    agency: "CDFW",
    summary: "An overview of the seven freshwater fish sold commercially in California at the time, including hitch. It covers fishing methods, catches, and markets.",
    takeaways: [
      "Clear Lake had been the state's main producer since 1955",
      "Hitch sold for the same price as Sacramento blackfish but made up only a small part of the catch",
      "Hitch were trucked alive to markets in San Francisco's Chinatown",
      "Carp led the 1960 catch by weight, and Sacramento blackfish led by value"
    ],
    tags: ["commercial fishery","history","carp","Sacramento blackfish","historical"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18081"
  },
  {
    title: "Synonymy, Characters, and Variation of Gila crassicauda, a Rare Californian Minnow, with an Account of Its Hybridization with Lavinia exilicauda",
    year: 1963,
    source: "Robert Rush Miller, California Fish and Game 49(1):20-29",
    summary: "A scientific description of the thicktail chub, a native minnow that once lived in Clear Lake and was close to extinction when this was written. It also documents natural crosses between the chub and hitch.",
    takeaways: [
      "The last known specimen was caught in the Sacramento River near Rio Vista in 1950",
      "Museum specimens include a thicktail chub collected at Clear Lake in 1873",
      "Only five chub-hitch hybrids were available to study",
      "The author links the chub's decline to dams, irrigation, drained marshes, and introduced species"
    ],
    tags: ["thicktail chub","hybridization","native species","extinction","taxonomy","historical"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18126"
  },
  {
    title: "The Status of the Native Fishes of Clear Lake, Lake County, California",
    year: 1963,
    source: "Cook, Moore & Conners, The Wasmann Journal of Biology 24(1), 1966 (field work 1961-1963)",
    agency: "Lake County Mosquito Abatement District",
    summary: "Results from three years of netting, from 1961 through 1963, compared with earlier accounts to show which native fish were holding on and which were disappearing.",
    takeaways: [
      "Hitch was the most abundant native fish in the lake, a rebound from its scarcity in the late 1940s",
      "Large numbers of hitch ran up every passable creek in 1961 to 1963, but few were seen in the dry spring of 1964",
      "Hitch were also seen spawning along rocky shorelines",
      "Thicktail chub, trout, sucker, pikeminnow, splittail, and Sacramento perch had disappeared or were heading that way",
      "The authors point to earlier drying of streams, introduced fish, and pollution"
    ],
    tags: ["general survey","native species","population","spawning","fish community","historical"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18228"
  },
  {
    title: "Observations on the Spawning of Sacramento Hitch in a Lacustrine Environment",
    year: 1960,
    source: "J. B. Kimsey, California Fish and Game 46(2):211-215",
    agency: "CDFW",
    summary: "Early confirmed records of hitch spawning in Clear Lake itself instead of in a stream. At the time, Clear Lake hitch were classified as Sacramento hitch.",
    takeaways: [
      "Hitch spawned in wave-washed gravel at Lakeport in 1956 and at Clear Lake Oaks in 1957",
      "Eggs collected at Clear Lake Oaks were hatched in a laboratory and confirmed as hitch",
      "A farm pond in the Schindler Creek drainage held a large population with no stream access",
      "Shore spawning did not make up for poor stream years. Egg predators such as carp may be one reason"
    ],
    tags: ["spawning","in-lake","habitat","carp","historical","CDFW"],
    locations: ["lake","schindler"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17429"
  },
  {
    title: "The Fishery of Clear Lake, Lake County, California",
    year: 1951,
    source: "Garth I. Murphy, California Fish and Game 37(4):439-484",
    agency: "CDFW",
    summary: "A broad study of the lake, its fish, and its sport fishery from 1946 to 1950. It explains why stream-spawning native fish, including hitch, dropped sharply in the early 1940s.",
    takeaways: [
      "The decline is tied to several dry years combined with heavier irrigation during the war",
      "In 1949, irrigation cut off Kelsey Creek in May, stranding most of that year's young hitch",
      "Steady flows into midsummer in 1948 produced a large crop of young hitch",
      "The hitch crop failed in 1946, 1947, and 1949",
      "Losing these native fish also meant less food for bass and catfish, which hurt sport fishing"
    ],
    tags: ["fishery evaluation","streamflow","water diversions","spawning","decline","kelsey","historical","CDFW"],
    locations: ["lake","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18080"
  },
  {
    title: "Notes on the Biology of the Sacramento Hitch (Lavinia e. exilicauda) of Clear Lake, Lake County, California",
    year: 1948,
    source: "Garth I. Murphy, California Fish and Game 34(3)",
    agency: "CDFW",
    summary: "An early, detailed study of hitch biology at Clear Lake, covering diet, spawning, growth, and early life. At the time, Clear Lake hitch were classified as Sacramento hitch.",
    takeaways: [
      "Adults enter the creeks in late March and early April, after late spring rains",
      "Locals called the last big storm of the season the \"hitch rain\"",
      "Spawning success depended completely on stream runoff, so numbers rose and fell sharply",
      "Young hitch moved to the lake at about one inch long, roughly one month old",
      "Hitch had apparently not spawned successfully since 1943 or 1944"
    ],
    tags: ["life history","spawning","streamflow","diet","historical","CDFW"],
    locations: ["lake","scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18079"
  },
  {
    title: "The Relationship of Fish to the Clear Lake Gnat, in Clear Lake, California",
    year: 1943,
    source: "Lindquist, Deonier & Hancey, California Fish and Game 29(4):196-202",
    agency: "USDA",
    summary: "Federal insect researchers examined the stomachs of 355 fish to learn which species help control the Clear Lake gnat.",
    takeaways: [
      "17 fish species were recorded in Clear Lake from 1938 to 1941, and 10 species were examined",
      "Gnats turned up in 36 percent of the hitch stomachs that contained food",
      "Young hitch, 2 to 3 inches long, ate egg-laying gnats near shore. Larger hitch moved offshore and ate plankton",
      "White catfish, brown bullhead, and splittail were the main gnat eaters",
      "The authors warn that losing fish would weaken natural control of the gnat"
    ],
    tags: ["Clear Lake gnat","diet","fish community","historical"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18078"
  },
  {
    title: "A Biological Survey of Clear Lake, Lake County",
    year: 1925,
    source: "George A. Coleman, California Fish and Game 16(3), 1930 (field work January-April 1925)",
    summary: "A four-month survey of the lake bottom, plankton, plants, and fish, based at Clear Lake Park in early 1925.",
    takeaways: [
      "Hitch was described as the most abundant fish in the area's lakes, including Blue Lakes",
      "Hitch entered all the creeks in March to spawn on shallow riffles, in numbers so thick it was hard to step without treading on them",
      "The author called hitch excellent eating and wanted more people to use them",
      "Tribal communities dried large quantities of blackfish each year for food"
    ],
    tags: ["general survey","habitat","plankton","spawning","historical"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18077"
  },
  {
    title: "List of the Fishes Inhabiting Clear Lake, California",
    year: 1895,
    source: "Jordan & Gilbert, Bulletin of the United States Fish Commission",
    agency: "U.S. Fish Commission",
    summary: "An early scientific list of Clear Lake's fish, from two leading fish scientists of the time. It includes 13 native fish plus introduced species.",
    takeaways: [
      "Hitch, also recorded as \"chy,\" was very common and reached 14 inches long",
      "Sacramento blackfish was the most common fish and was widely eaten",
      "Sacramento perch was becoming scarcer, which the authors blamed on carp",
      "Carp and catfish were already very common"
    ],
    tags: ["fish community","native species","invasive species","carp","history","historical"],
    locations: ["lake","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18076"
  },
  {
    title: "Report of Operations in California in 1873. A. Clear Lake",
    year: 1873,
    source: "Livingston Stone, U.S. Commission of Fish and Fisheries (published 1876)",
    agency: "U.S. Fish Commission",
    summary: "One of the earliest written accounts of Clear Lake's fish. Stone was on Kelsey Creek in early 1873 to help set up a hatchery for lake whitefish brought from the Great Lakes.",
    takeaways: [
      "Spring spawning runs filled Kelsey Creek and other tributaries so densely that it was hard to ford them on horseback",
      "Tribal communities dried hitch for food, sometimes covering an acre or two of ground",
      "Stone listed \"hitch\" and \"chy\" as two different fish. Later accounts treat them as one",
      "About 25,000 whitefish were hatched and released into the lake",
      "Trout were already declining quickly from fishing on their spawning grounds"
    ],
    tags: ["history","spawning","tribal","fish community","historical"],
    locations: ["lake","kelsey"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/4182"
  },

  /* ─────────────────────────────────────────
     POLICY / LISTINGS
  ───────────────────────────────────────── */
  {
    title: "Settlement Sets June 2028 Deadline for a Final Federal Listing Decision",
    year: 2026,
    source: "Center for Biological Diversity v. U.S. Fish and Wildlife Service, U.S. District Court, Northern District of California (filed November 25, 2026)",
    agency: "Center for Biological Diversity",
    summary: "The agreement that resolves the 2026 lawsuit over the overdue final listing rule. It gives the U.S. Fish and Wildlife Service until June 21, 2028, to send its decision on the Clear Lake hitch to the Federal Register.",
    takeaways: [
      "The Service must submit its determination on or before June 21, 2028",
      "The agreement sets a date, not an outcome. It does not require the Service to list the hitch",
      "The deadline can be extended for a lapse in federal funding, or changed by the court for good cause"
    ],
    tags: ["federal listing","ESA","USFWS","policy","settlement"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/18230",
    links: [
      { label: "Settlement agreement", url: "https://www.lakecountyca.gov/DocumentCenter/View/18230" },
      { label: "Press release", url: "https://biologicaldiversity.org/w/news/press-releases/legal-agreement-requires-final-decision-to-protect-californias-clear-lake-hitch-2026-11-30/" }
    ]
  },
  {
    title: "Clear Lake Watershed and Chi Co-Management Agreement",
    year: 2026,
    source: "California Natural Resources Agency, news release (September 11, 2026)",
    agency: "CNRA",
    summary: "Tribal, state, and local governments signed an agreement at Big Valley Rancheria to manage and restore the Clear Lake watershed together, including recovery of the chi (Clear Lake hitch).",
    takeaways: [
      "Brings together 23 government parties under one shared framework",
      "The state calls it California's first watershed co-management agreement since AB 1284 passed in 2024",
      "Goals include better water quality, restored habitat, and stronger native fish populations",
      "An oxygenation project in the Oaks Arm and an algae harvesting project were marked the same day"
    ],
    tags: ["policy","tribal","co-management","conservation","water quality","habitat"],
    locations: ["lake"],
    url: "https://resources.ca.gov/Newsroom/Page-Content/News-List/Tribes-California-and-local-governments-sign-historic-agreement",
    links: [
      { label: "View news release", url: "https://resources.ca.gov/Newsroom/Page-Content/News-List/Tribes-California-and-local-governments-sign-historic-agreement" }
    ]
  },
  {
    title: "State Commission Letter Supporting Federal Listing of the Clear Lake Hitch",
    year: 2024,
    source: "California Fish and Game Commission, letter to USFWS (December 24, 2024)",
    agency: "California Fish and Game Commission",
    summary: "The state commission urged the U.S. Fish and Wildlife Service to protect the hitch under the federal Endangered Species Act as soon as possible.",
    takeaways: [
      "Credits emergency measures since 2022 and a very wet 2023 with averting extinction",
      "Says too few young hitch are still surviving to sustain the species",
      "Describes state, tribal, and local work since the first hitch summit in December 2022"
    ],
    tags: ["federal listing","ESA","policy"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17852",
    links: [
      { label: "View letter", url: "https://www.lakecountyca.gov/DocumentCenter/View/17852" }
    ]
  },
  {
    title: "Species Status Assessment for the Clear Lake Hitch, Version 2.1",
    year: 2024,
    source: "U.S. Fish and Wildlife Service (October 2024)",
    agency: "USFWS",
    summary: "The federal scientific review behind the 2025 proposal to list the hitch as threatened. It covers hitch biology, habitat needs, threats, and possible futures.",
    takeaways: [
      "Identifies two reproducing populations: Clear Lake with its tributaries, and Thurston Lake",
      "Because the range is so small, one large event could affect both populations at once",
      "Threats include lost spawning streams, lost wetlands and tules, poor lake water quality, and introduced species",
      "There is still no statistically valid estimate of the total population"
    ],
    tags: ["federal listing","ESA","USFWS","SSA","habitat","population","threats"],
    locations: ["lake","thurston"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/15842"
  },
  {
    title: "Emergency Information Order Regulations for the Clear Lake Watershed",
    year: 2023,
    source: "State Water Resources Control Board, Resolution No. 2023-0044 (December 2023)",
    agency: "SWRCB",
    summary: "Emergency rules that let the State Water Board require water users in the Clear Lake watershed, including groundwater pumpers, to report how they use water.",
    takeaways: [
      "The information helps show how pumping and other water use affect creek flows during hitch spawning and migration",
      "The board names lack of water in spawning creeks as a primary threat to hitch survival",
      "The rules were set to last one year unless renewed",
      "Work focused on Cole, Kelsey, Adobe, Manning, Scotts, and Middle creeks"
    ],
    tags: ["policy","emergency","groundwater","streamflow","drought"],
    locations: ["kelsey","adobe","cole","manning","scotts_sys"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17884"
  },
  {
    title: "Executive Order N-5-23: Protecting Flows for Clear Lake Hitch and Other Native Fish",
    year: 2023,
    source: "Governor Gavin Newsom, State of California (March 24, 2023)",
    agency: "State of California",
    summary: "A statewide drought order that also directs state agencies to study and protect the stream flows that hitch need.",
    takeaways: [
      "Directs the State Water Board and CDFW to evaluate minimum flows for hitch and other native fish",
      "Asks agencies to work with tribes and water users on voluntary steps first",
      "If voluntary steps fall short, the board must consider emergency flow rules",
      "Led to CDFW's 2026 instream flow evaluation"
    ],
    tags: ["policy","emergency","drought","streamflow"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17883",
    links: [
      { label: "View order", url: "https://www.lakecountyca.gov/DocumentCenter/View/17883" }
    ]
  },
  {
    title: "Requests for Emergency Federal Listing of the Clear Lake Hitch",
    year: 2022,
    source: "California Fish and Game Commission (November 3, 2022); Center for Biological Diversity and four tribes (December 5, 2022)",
    agency: "California Fish and Game Commission / Center for Biological Diversity",
    summary: "Two letters asking the U.S. Fish and Wildlife Service to use its emergency powers to protect the hitch before the 2023 spawning season.",
    takeaways: [
      "Both letters say hitch had not spawned successfully since 2017",
      "With a lifespan of about six years, the 2023 season was seen as critical to survival",
      "Big Valley, Robinson Rancheria, Habematolel Pomo of Upper Lake, and Scotts Valley joined the December request"
    ],
    tags: ["federal listing","ESA","policy","emergency","tribal","drought"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17855",
    links: [
      { label: "Commission letter", url: "https://www.lakecountyca.gov/DocumentCenter/View/17855" },
      { label: "Emergency listing request", url: "https://www.lakecountyca.gov/DocumentCenter/View/17854" }
    ]
  },
  {
    title: "Settlement Requiring a New Federal Listing Decision for the Clear Lake Hitch",
    year: 2022,
    source: "Center for Biological Diversity v. U.S. Fish and Wildlife Service, U.S. District Court, Northern District of California (April 14, 2022)",
    agency: "Center for Biological Diversity",
    summary: "The agreement that ended the 2021 lawsuit. The U.S. Fish and Wildlife Service agreed to reconsider its 2020 decision not to list the hitch.",
    takeaways: [
      "Set a deadline of January 12, 2025, for a new 12-month finding",
      "The Service agreed to ask tribes, agencies, and scientists for updated information",
      "Led to the January 2025 proposal to list the hitch as threatened"
    ],
    tags: ["federal listing","ESA","USFWS","policy","settlement"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/5934",
    links: [
      { label: "View agreement", url: "https://www.lakecountyca.gov/DocumentCenter/View/5934" }
    ]
  },
  {
    title: "Lawsuit Challenging the Denial of Federal Protection for the Clear Lake Hitch",
    year: 2021,
    source: "Center for Biological Diversity, notice of intent (February 25, 2021) and complaint (August 17, 2021)",
    agency: "Center for Biological Diversity",
    summary: "The Center for Biological Diversity sued the U.S. Fish and Wildlife Service over its December 2020 finding that the hitch did not warrant federal protection.",
    takeaways: [
      "Argues the finding ignored the best available science, including the Service's own assessment",
      "States that 92 percent of historical stream spawning habitat can no longer be used",
      "These documents give the plaintiff's side of the case, not a court ruling. The case settled in April 2022"
    ],
    tags: ["federal listing","ESA","USFWS","policy","lawsuit"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/5935",
    links: [
      { label: "Notice of intent", url: "https://www.lakecountyca.gov/DocumentCenter/View/5935" },
      { label: "Complaint", url: "https://www.lakecountyca.gov/DocumentCenter/View/17880" }
    ]
  },
  {
    title: "12-Month Finding: Federal Listing of the Clear Lake Hitch Not Warranted",
    year: 2020,
    source: "U.S. Fish and Wildlife Service, Federal Register 85 FR 78029 (December 3, 2020)",
    agency: "USFWS",
    summary: "The U.S. Fish and Wildlife Service decided that the hitch did not need protection as an endangered or threatened species. The hitch was one of 11 species covered in the same notice.",
    takeaways: [
      "The Service cited the hitch's long life span, high egg production, and flexible spawning habits",
      "It did not expect the hitch to be in danger of extinction within 50 years",
      "It also pointed to protection under the state Endangered Species Act and local ordinances",
      "The finding was challenged in court in 2021 and later reconsidered"
    ],
    tags: ["federal listing","ESA","USFWS","policy","12-month finding"],
    locations: ["lake","thurston"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/5938",
    links: [
      { label: "USFWS finding", url: "https://www.lakecountyca.gov/DocumentCenter/View/5938" },
      { label: "Federal Register", url: "https://www.lakecountyca.gov/DocumentCenter/View/17868" }
    ]
  },
  {
    title: "Lawsuit over Overdue Federal Decisions for the Clear Lake Hitch and Other Species",
    year: 2020,
    source: "Center for Biological Diversity, notice of intent (November 20, 2019) and complaint (February 27, 2020)",
    agency: "Center for Biological Diversity",
    summary: "A nationwide lawsuit over missed Endangered Species Act deadlines for more than 200 species, including the Clear Lake hitch.",
    takeaways: [
      "Asked the court to order 12-month findings for 231 species waiting on listing decisions",
      "Says the Service faced a backlog of more than 500 species",
      "These documents give the plaintiff's side of the case, not a court ruling"
    ],
    tags: ["federal listing","ESA","USFWS","policy","lawsuit"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17882",
    links: [
      { label: "Notice of intent", url: "https://www.lakecountyca.gov/DocumentCenter/View/17882" },
      { label: "Complaint", url: "https://www.lakecountyca.gov/DocumentCenter/View/17881" }
    ]
  },
  {
    title: "Information to Aid the Listing Decision and Critical Habitat Designation of the Clear Lake Hitch",
    year: 2018,
    source: "U.S. Geological Survey, final report prepared for USFWS (December 2018)",
    agency: "USGS",
    summary: "USGS gathered new information for the federal listing decision, including summer netting across the lake and chemical tracing of where hitch were born.",
    takeaways: [
      "577 hitch were caught in 504 gill net sets during the summers of 2017 and 2018",
      "Hitch was the most abundant species netted in 2018. The authors note that gear and timing probably played a part",
      "Very few juveniles were found in 2018, a sign of poor reproduction or survival",
      "Low-oxygen water was widespread near the lake bottom in both summers",
      "Ear bone chemistry traced adult hitch back to several different groups of streams"
    ],
    tags: ["federal listing","ESA","USGS","population","habitat","dissolved oxygen","strontium isotopes","gillnet survey"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/5939"
  },
  {
    title: "Regulation Adding the Clear Lake Hitch to California's Threatened Species List",
    year: 2016,
    source: "California Code of Regulations, Title 14, Section 670.5(b)(2)(F) (filed November 29, 2016)",
    agency: "California Fish and Game Commission",
    summary: "The final step in the state listing. The regulation names the Clear Lake hitch as a threatened species and took effect January 1, 2017.",
    takeaways: [
      "Filed November 29, 2016, and in effect from January 1, 2017",
      "Lists the hitch under threatened fishes at subsection (b)(2)(F)"
    ],
    tags: ["state listing","CESA","CA threatened","policy","regulation"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17896",
    links: [
      { label: "2016 register", url: "https://www.lakecountyca.gov/DocumentCenter/View/17896" },
      { label: "Current regulation", url: "https://govt.westlaw.com/calregs/Document/I0949045066FB11F0A66B9AFD44C4E698?transitionType=Default&contextData=(sc.Default)" }
    ]
  },
  {
    title: "State Commission Adopts the Clear Lake Hitch Threatened Listing",
    year: 2016,
    source: "California Fish and Game Commission, meeting of February 10-11, 2016",
    agency: "California Fish and Game Commission",
    summary: "The meeting where the commission adopted regulations adding the Clear Lake hitch to the state's list of threatened species.",
    takeaways: [
      "The listing was item 27 on the agenda, on the consent calendar",
      "A recording of the February 11 meeting is available from CAL-SPAN"
    ],
    tags: ["state listing","CESA","CA threatened","policy"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17875",
    links: [
      { label: "Agenda", url: "https://www.lakecountyca.gov/DocumentCenter/View/17875" },
      { label: "Meeting video", url: "https://cal-span.org/meeting/cfg_20160211/" }
    ]
  },
  {
    title: "Proposed Regulation to Add the Clear Lake Hitch to California's Threatened Species List",
    year: 2015,
    source: "California Fish and Game Commission (December 18, 2015); California Regulatory Notice Register 2015, No. 52-Z",
    agency: "California Fish and Game Commission",
    summary: "The formal notice proposing to write the hitch's threatened status into state regulations, following the commission's 2014 decision.",
    takeaways: [
      "Names four main threats: habitat loss or change, predation, competition, and climate change",
      "Set a public hearing for February 11, 2016, in Sacramento",
      "The commission expected no significant statewide economic impact"
    ],
    tags: ["state listing","CESA","policy","regulation"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17877",
    links: [
      { label: "Commission notice", url: "https://www.lakecountyca.gov/DocumentCenter/View/17877" },
      { label: "Notice Register", url: "https://www.lakecountyca.gov/DocumentCenter/View/17876" }
    ]
  },
  {
    title: "90-Day Finding: Federal Listing of the Clear Lake Hitch May Be Warranted",
    year: 2015,
    source: "U.S. Fish and Wildlife Service, Federal Register 80 FR 19259 (April 10, 2015)",
    agency: "USFWS",
    summary: "The first federal response to the 2012 petition. The U.S. Fish and Wildlife Service found enough evidence to start a full status review of the hitch.",
    takeaways: [
      "Found that the petition presented substantial information that listing may be warranted",
      "Opened a status review and asked the public for information",
      "This was a first screening step, not a decision to list"
    ],
    tags: ["federal listing","ESA","USFWS","policy","90-day finding"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17864",
    links: [
      { label: "USFWS finding", url: "https://www.lakecountyca.gov/DocumentCenter/View/17864" },
      { label: "Federal Register", url: "https://www.lakecountyca.gov/DocumentCenter/View/17863" }
    ]
  },
  {
    title: "State Finding that Listing the Clear Lake Hitch as Threatened Is Warranted",
    year: 2014,
    source: "California Fish and Game Commission, notice of findings; California Regulatory Notice Register 2014, No. 52-Z",
    agency: "California Fish and Game Commission",
    summary: "The commission's formal findings from its August 6, 2014, decision that the Clear Lake hitch should be listed as threatened under the California Endangered Species Act.",
    takeaways: [
      "Found the hitch likely to become in serious danger of extinction without state protection",
      "Names habitat loss, predation, and competition among the causes",
      "Notes that wetlands juvenile hitch depend on were drained and filled for towns and farms",
      "The listing was written into state regulations in 2016"
    ],
    tags: ["state listing","CESA","CA threatened","policy","threats"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17848",
    links: [
      { label: "Commission findings", url: "https://www.lakecountyca.gov/DocumentCenter/View/17848" },
      { label: "Notice Register", url: "https://www.lakecountyca.gov/DocumentCenter/View/17847" }
    ]
  },
  {
    title: "Clear Lake Hitch Declared a Candidate Species under the California Endangered Species Act",
    year: 2013,
    source: "California Fish and Game Commission, notice of findings (March 2013); California Regulatory Notice Register 2013, No. 12-Z",
    agency: "California Fish and Game Commission",
    summary: "The commission accepted the listing petition at its March 6, 2013, meeting and declared the hitch a candidate species.",
    takeaways: [
      "Candidate species receive the same protection from take as listed species",
      "Gave the Department of Fish and Wildlife one year to report on whether listing was warranted"
    ],
    tags: ["state listing","CESA","candidate species","policy"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17869",
    links: [
      { label: "Commission notice", url: "https://www.lakecountyca.gov/DocumentCenter/View/17869" },
      { label: "Notice Register", url: "https://www.lakecountyca.gov/DocumentCenter/View/17871" }
    ]
  },
  {
    title: "CDFW Evaluation of the Petition to List the Clear Lake Hitch as Threatened",
    year: 2013,
    source: "California Department of Fish and Wildlife, report to the Fish and Game Commission (January 2013)",
    agency: "CDFW",
    summary: "The department's first review of the state listing petition. It recommended that the commission accept the petition and consider the listing.",
    takeaways: [
      "Found enough scientific information to indicate that listing may be warranted",
      "Pointed to the decline from historical numbers and the loss of spawning habitat as the most critical factors",
      "Cautioned that data on past and current population size was limited"
    ],
    tags: ["state listing","CESA","policy","CDFW","population decline"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17862"
  },
  {
    title: "Petition to List the Clear Lake Hitch as Threatened under the California Endangered Species Act",
    year: 2012,
    source: "Center for Biological Diversity (September 25, 2012); California Regulatory Notice Register 2012, No. 41-Z",
    agency: "Center for Biological Diversity",
    summary: "The petition that began the state listing process, with the official notice that the commission had received it.",
    takeaways: [
      "Describes the drop from massive historical spawning runs to a small fraction of that number",
      "Cites blocked and degraded streams, lost wetlands, water diversions, introduced fish, and pollution",
      "Notice of the petition was published in October 2012"
    ],
    tags: ["state listing","CESA","petition","policy","population decline"],
    locations: ["lake","kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/5937",
    links: [
      { label: "Petition", url: "https://www.lakecountyca.gov/DocumentCenter/View/5937" },
      { label: "Notice of receipt", url: "https://www.lakecountyca.gov/DocumentCenter/View/17895" }
    ]
  },
  {
    title: "Petition to List the Clear Lake Hitch as Endangered or Threatened under the Federal Endangered Species Act",
    year: 2012,
    source: "Center for Biological Diversity (September 25, 2012)",
    agency: "Center for Biological Diversity",
    summary: "The petition that began the federal listing process, sent to the U.S. Fish and Wildlife Service on the same day as the state petition.",
    takeaways: [
      "Says hitch fell from millions of spawners historically to a few thousand",
      "Says only Kelsey and Adobe creeks still had significant spawning in recent years",
      "Cites lost habitat, migration barriers, water pumping, introduced fish, pollution, and climate change"
    ],
    tags: ["federal listing","ESA","petition","policy","population decline"],
    locations: ["lake","kelsey","adobe"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17856",
    links: [
      { label: "View petition", url: "https://www.lakecountyca.gov/DocumentCenter/View/17856" }
    ]
  },
  {
    title: "Lawsuit Seeking a Final Federal Listing Decision for the Clear Lake Hitch",
    year: 2026,
    source: "Center for Biological Diversity, notice of intent (February 3, 2026) and complaint (April 21, 2026)",
    agency: "Center for Biological Diversity",
    summary: "The Center for Biological Diversity sued the U.S. Fish & Wildlife Service after the January 16, 2026 deadline for a final decision on the proposed threatened listing passed without a final rule.",
    takeaways: [
      "The complaint asks the court to order the Service to issue a final listing rule by a set date",
      "These documents give the plaintiff's side of the case, not a court ruling or agency finding",
      "A settlement filed in November 2026 set a June 21, 2028, deadline for the decision"
    ],
    tags: ["federal listing","ESA","USFWS","policy","lawsuit"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17867",
    links: [
      { label: "Notice of intent", url: "https://www.lakecountyca.gov/DocumentCenter/View/17866" },
      { label: "Complaint", url: "https://www.lakecountyca.gov/DocumentCenter/View/17867" },
      { label: "Press release", url: "https://biologicaldiversity.org/w/news/press-releases/lawsuit-seeks-endangered-species-protection-for-californias-clear-lake-hitch-2026-04-21/" }
    ]
  },
  {
    title: "Proposed Rule: Threatened Species Status for Clear Lake Hitch Under the Federal ESA",
    year: 2025,
    source: "U.S. Fish & Wildlife Service, Federal Register 90 FR 4916 (January 16, 2025)",
    agency: "USFWS",
    summary: "The federal proposal to list the Clear Lake hitch as threatened under the Endangered Species Act with a Section 4(d) rule. The proposal deferred designation of critical habitat to a later date. Based on a comprehensive Species Status Assessment evaluating population viability under multiple climate scenarios.",
    takeaways: [
      "USFWS proposes threatened (not endangered) listing with a Section 4(d) rule allowing some flexibility for conservation-beneficial activities",
      "Critical habitat was not designated in this rule; USFWS stated it would be proposed at a later date",
      "Species Status Assessment found hitch at high risk of extinction within 50 years under most climate scenarios",
      "Dr. Peter Moyle (UC Davis): hitch is 'extremely likely to be driven to extinction by 2100' without intervention",
      "Thurston Lake population treated as a distinct demographic unit. Its isolation makes it both a critical refugia and a separate conservation concern"
    ],
    tags: ["federal listing","ESA","USFWS","policy","Section 4(d)","SSA","climate","Thurston Lake"],
    locations: ["lake","thurston","kelsey","adobe","forbes","manning","cole","burns"],
    url: "https://www.federalregister.gov/documents/2025/01/16/2024-31756/endangered-and-threatened-wildlife-and-plants-threatened-species-status-with-section-4d-rule-for"
  },
  {
    title: "Lake County Resolution Declaring a Local State of Emergency for the Clear Lake Hitch",
    year: 2023,
    source: "Lake County Board of Supervisors, February 2023",
    agency: "Lake County",
    summary: "Lake County officially declared a local state of emergency due to the imminent risk of hitch extinction. The resolution followed multiple consecutive drought years that caused near-total spawning failure and was triggered by 2021 and 2022 spawner counts of 120 and 306 fish respectively.",
    takeaways: [
      "Emergency declared February 2023 following 120 spawners (2021) and 306 spawners (2022)",
      "Cited prolonged drought, tributary dewatering, and invasive species as converging threats",
      "Enabled expedited multi-agency coordination between county, state, federal, and tribal partners",
      "2023 season (ironically boosted by record winter rains) produced 2,548 spawners: the all-time record"
    ],
    tags: ["policy","emergency","drought","Lake County","conservation"],
    locations: ["lake"],
    url: "https://www.lakecountyca.gov/DocumentCenter/View/17853"
  },
  {
    title: "Clear Lake Hitch: CDFW Status Review and California Threatened Listing",
    year: 2014,
    source: "California Department of Fish and Wildlife (CDFW), Status Review, R2 Fish",
    agency: "CDFW",
    summary: "The formal status review that resulted in the Clear Lake hitch being listed as threatened under CESA in August 2014. Comprehensively assessed population trends, habitat conditions, and threats including drought, tributary dewatering, invasive species, and agricultural diversions.",
    takeaways: [
      "CDFW listed CLH as threatened under CESA, effective August 2014",
      "Documented ~100-fold population decline from historically massive spawning runs",
      "Primary threats identified: drought, tributary dewatering, bass and carp predation/competition, agricultural water diversions, and road crossing barriers",
      "Recommended continued spawner surveys, tributary habitat restoration, and invasive species management",
      "Preceded by a 2012 petition from the Center for Biological Diversity"
    ],
    tags: ["state listing","CESA","CA threatened","status review","CDFW","population decline","threats"],
    locations: ["lake","kelsey","adobe"],
    url: "https://nrm.dfg.ca.gov/FileHandler.ashx?DocumentID=86747"
  }
];
