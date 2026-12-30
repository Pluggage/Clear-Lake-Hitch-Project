// Funded projects for Clear Lake hitch and Clear Lake. Every amount here comes from the
// linked source. Where no source gives an amount or a current status, say so; don't estimate.

/** Shown on the page. Update it whenever the entries are re-checked. */
export const LAST_CHECKED = "December 30, 2026"

export type Status = "Underway" | "Planning" | "Funded" | "Awaiting contract" | "Not started"

export interface Project {
  name: string
  summary: string
  lead: string
  funder: string
  /** Leave out when no source gives a figure. */
  amount?: string
  status: Status
  statusDetail: string
  sources: { label: string; href: string }[]
}

export interface ProjectGroup {
  id: string
  title: string
  intro: string
  projects: Project[]
}

const BRC_REPORT = {
  label: "Blue Ribbon Committee draft 2025 report",
  href: "https://resources.ca.gov/-/media/CNRA-Website/Files/Initiatives/Blue-Ribbon-Committee-for-the-Rehabilitation-of-Clear-Lake/12-18-25-BRC-Annual-Report-_v1.pdf",
}
// Attachment 2 (page 21) lists the state grant amount for each task.
const COUNTY_GRANT_TASKS = {
  label: "County grant task list, 2024",
  href: "https://www.lakecountyca.gov/DocumentCenter/View/12488",
}
const COUNTY_WRA_AGREEMENTS = {
  label: "County board item on the WRA agreements, March 2026",
  href: "https://countyoflake.legistar.com/LegislationDetail.aspx?ID=7949675&GUID=8F97BCED-1263-4CEA-A85C-83DEC536634B",
}
const COUNTY_STREAMS = {
  label: "County Stream Restoration page",
  href: "https://www.lakecountyca.gov/1601/Stream-Restoration",
}
const STATE_AGREEMENT = {
  label: "State announcement, Sept 11, 2026",
  href: "https://resources.ca.gov/Newsroom/Page-Content/News-List/Tribes-California-and-local-governments-sign-historic-agreement",
}
const CDFW_SEPT_2024 = {
  label: "CDFW awards, Sept 25, 2024",
  href: "https://wildlife.ca.gov/News/Archive/cdfw-awards-41m-to-critical-restoration-projects-statewide",
}

export const projectGroups: ProjectGroup[] = [
  {
    id: "passage",
    title: "Fish passage and creek habitat",
    intro: "Removing barriers and restoring the creeks hitch use to spawn.",
    projects: [
      {
        name: "Kelsey Creek Main Street barrier removal",
        summary:
          "Replaces the fish ladder and barrier at the Main Street bridge in Kelseyville with a ramp hitch can swim up, reopening about two miles of pools and spawning habitat.",
        lead: "Big Valley Band of Pomo Indians",
        funder: "CDFW (Proposition 1); California Natural Resources Agency (Proposition 68)",
        amount: "$350,000 for planning (2022), plus $626,000 for restoration",
        status: "Not started",
        statusDetail: "Work has not started. The $626,000 award was listed as awaiting contract in December 2025.",
        sources: [
          { label: "CDFW awards, June 2022", href: "https://wildlife.ca.gov/News/Archive/cdfw-awards-26-million-for-ecosystem-and-watershed-restoration-protection-and-scientific-study-projects-statewide" },
          BRC_REPORT,
          { label: "FlowWest project page", href: "https://www.flowwest.com/projects/kelsey-creek-fish-passage-improvement-project" },
        ],
      },
      {
        name: "Tule Lake and Scotts Creek fish passage assessment and Scotts Valley flood reduction plan",
        summary:
          "Studies how water moves between Tule Lake and Scotts Creek, identifies barriers, and prepares designs and permits for removing or replacing them. It also includes a plan to reduce flooding in Scotts Valley.",
        lead: "Lake County Watershed Protection District",
        funder: "California Wildlife Conservation Board",
        amount: "$1,055,050 (part of a $2,730,970 grant). The flood plan adds $100,000 from outside the grant.",
        status: "Planning",
        statusDetail: "WRA is contracted for planning and design. Baseline conditions and conceptual designs were presented in November 2026.",
        sources: [
          COUNTY_GRANT_TASKS,
          { label: "County request for proposals, 2025", href: "https://www.lakecountyca.gov/DocumentCenter/View/14903" },
          COUNTY_WRA_AGREEMENTS,
          COUNTY_STREAMS,
        ],
      },
      {
        name: "Highland Creek Conjunctive Use Assessment",
        summary:
          "Looks at changing how Highland Springs Reservoir stores and releases water, so that Highland and Adobe creeks keep flowing while hitch spawn.",
        lead: "Lake County Watershed Protection District",
        funder: "California Wildlife Conservation Board",
        amount: "$703,000 (part of the same $2,730,970 grant)",
        status: "Planning",
        statusDetail: "WRA is contracted for planning and design. The agreement went to the County board in March 2026.",
        sources: [
          COUNTY_GRANT_TASKS,
          COUNTY_WRA_AGREEMENTS,
          { label: "State environmental filing, Feb 2024", href: "https://ceqanet.lci.ca.gov/2024020705" },
        ],
      },
      {
        name: "Bell Hill Road at Adobe Creek Culvert Replacement Project",
        summary:
          "Plans a replacement for the Bell Hill Road crossing over Adobe Creek, where nine culverts block hitch, collect sediment, and add to flooding.",
        lead: "Lake County Watershed Protection District",
        funder: "California Wildlife Conservation Board",
        amount: "$564,950 (part of the same $2,730,970 grant)",
        status: "Planning",
        statusDetail: "Balance Hydrologics is contracted for planning and design. The agreement went to the County board in July 2026.",
        sources: [
          COUNTY_GRANT_TASKS,
          { label: "County request for proposals, May 2026", href: "https://www.lakecountyca.gov/bids.aspx?bidID=147" },
          { label: "County board item, July 2026", href: "https://countyoflake.legistar.com/LegislationDetail.aspx?ID=8144753&GUID=6924E33A-8B6E-4863-9600-A48B217D752C" },
        ],
      },
      {
        name: "Cole Creek Restoration Project",
        summary:
          "Aims to restore 1.55 miles of hitch spawning habitat by improving flows, reducing sediment barriers, and addressing local flooding.",
        lead: "Lake County Watershed Protection District",
        funder: "CDFW",
        amount: "Up to $500,122, for planning and design",
        status: "Planning",
        statusDetail: "FlowWest is contracted for planning and design, which is due by March 2028. Money for construction has not been found yet.",
        sources: [
          { label: "County board item on the grant, Sept 2025", href: "https://countyoflake.legistar.com/LegislationDetail.aspx?ID=7648717&GUID=4F4C215E-2D0A-4ECA-96E8-959261B4039B" },
          { label: "County board item on FlowWest, Aug 2026", href: "https://countyoflake.legistar.com/LegislationDetail.aspx?ID=8156064&GUID=0AE838FB-19D8-452C-9FFD-8DE811B11AAF" },
          { label: "Neighbors' project page", href: "https://colecreekflooding.com/plan/" },
        ],
      },
      {
        name: "Tejada Ranch Habitat Management Project",
        summary:
          "Clears debris dams and plugged culverts to restore fish passage from Blue Lakes to Scotts Creek, and reduces flood risk.",
        lead: "Robinson Rancheria Pomo Indians of California",
        funder: "U.S. Fish & Wildlife Service, National Fish Passage Program",
        amount: "$2,500,000",
        status: "Funded",
        statusDetail: "Funding confirmed in 2024. Current progress not confirmed.",
        sources: [
          { label: "USFWS project page", href: "https://www.fws.gov/project/tejada-ranch-habitat-management-project" },
          { label: "USFWS story, Sept 2024", href: "https://www.fws.gov/story/2024-09/healthy-habitat-hitch" },
        ],
      },
      {
        name: "Clover Creek Hitch Habitat Restoration Project",
        summary:
          "Restores 2.9 acres in the Clover Creek diversion channel by removing sediment and invasive plants and planting natives, to improve flow and hitch habitat.",
        lead: "Lake County Watershed Protection District",
        funder: "Caltrans mitigation funds",
        amount: "$123,750 contract for the fall 2026 channel work. Total funding not confirmed.",
        status: "Underway",
        statusDetail: "Sediment and vegetation were removed in October 2026. The project was scheduled for 2024 to 2027.",
        sources: [
          { label: "County board item, Oct 2026", href: "https://countyoflake.legistar.com/LegislationDetail.aspx?ID=8299089&GUID=CCF703E2-D3E9-427B-865C-1F8FE09D1A18" },
          { label: "County update, Feb 2025", href: "https://www.lakecountyca.gov/DocumentCenter/View/13752" },
        ],
      },
      {
        name: "Xabenapo (Old Robinson) Stream Habitat Enhancement",
        summary:
          "Acquires 99 acres on Middle, Robinson, and Scotts creeks, with restoration planned to increase hitch spawning habitat.",
        lead: "Robinson Rancheria Pomo Indians of California",
        funder: "CDFW",
        amount: "$1,295,000",
        status: "Funded",
        statusDetail: "Awarded in September 2024. Current progress not confirmed.",
        sources: [CDFW_SEPT_2024],
      },
    ],
  },
  {
    id: "wetlands",
    title: "Wetlands and shoreline",
    intro: "Young hitch depend on tules and shallow wetlands for food and cover.",
    projects: [
      {
        name: "Kuhla'Napo Wetland Preserve restoration",
        summary:
          "Breaches an old levee to reconnect 32 acres of historic wetland to Clear Lake. The preserve partners are also planning to restore Manning Creek for hitch.",
        lead: "Lake County Land Trust, with the Big Valley Band of Pomo Indians",
        funder: "CDFW",
        amount: "$1.1 million",
        status: "Planning",
        statusDetail: "An environmental filing for the levee work was posted in November 2026.",
        sources: [
          { label: "CDFW awards, Nov 14, 2024", href: "https://wildlife.ca.gov/News/Archive/cdfw-awards-17m-to-critical-restoration-projects-statewide" },
          { label: "State environmental filing, Nov 2026", href: "https://ceqanet.lci.ca.gov/2026110503" },
          { label: "Land Trust preserve page", href: "https://www.lakecountylandtrust.org/lands/kuulanapo-wetland-preserve" },
        ],
      },
      {
        name: "Middle Creek Restoration Project",
        summary:
          "Buys reclaimed land at the north end of the lake so it can be returned to wetland, which would cut the sediment and nutrients reaching Clear Lake and add habitat for young hitch.",
        lead: "County of Lake",
        funder: "California Department of Water Resources; federal community project funding",
        amount: "$15 million (state), plus $750,000 (federal)",
        status: "Underway",
        statusDetail: "Land buying continues. 21 properties were left to acquire in February 2026.",
        sources: [
          { label: "County project page", href: "https://www.lakecountyca.gov/1273/Middle-Creek-Restoration-Project" },
          { label: "State funding, Feb 2018", href: "https://a04.asmdc.org/news/20180213-aguiar-curry-secures-15-million-natural-resources-agency-complete-middle-creek" },
          { label: "Federal funding, Nov 2023", href: "https://mikethompson.house.gov/newsroom/press-releases/thompson-presents-750000-check-lake-county-officials-middle-creek-flood" },
          { label: "Committee minutes, Feb 2026", href: "https://www.lakecountyca.gov/AgendaCenter/ViewFile/Minutes/_02022026-1265" },
        ],
      },
      {
        name: "Shannon Wetlands acquisition, phase 1",
        summary: "Buys an 80-acre wetland property near Clear Lake, with the goal of restoring it later.",
        lead: "Lake County Land Trust",
        funder: "CDFW",
        amount: "$975,000",
        status: "Funded",
        statusDetail: "Awarded in September 2024. Completion of the purchase not confirmed.",
        sources: [CDFW_SEPT_2024],
      },
      {
        name: "EcoCultural Tule Restoration",
        summary: "Restores tule habitat around Clear Lake.",
        lead: "Tribal EcoRestoration Alliance",
        funder: "California Natural Resources Agency (Proposition 68)",
        amount: "$561,100",
        status: "Underway",
        statusDetail: "Listed as being implemented in December 2025.",
        sources: [BRC_REPORT],
      },
      {
        name: "Tule replanting and invasive aquatic plant removal",
        summary: "Replants tules and removes invasive aquatic vegetation.",
        lead: "Big Valley Band of Pomo Indians",
        funder: "California Natural Resources Agency (Proposition 68)",
        amount: "$220,300",
        status: "Awaiting contract",
        statusDetail: "Listed as awaiting contract in December 2025.",
        sources: [BRC_REPORT],
      },
    ],
  },
  {
    id: "science",
    title: "Hitch science and invasive fish",
    intro: "Tracking the fish, measuring creek flows, and reducing the carp and goldfish that eat hitch eggs.",
    projects: [
      {
        name: "Common carp and goldfish management",
        summary: "Removes invasive carp and goldfish from Clear Lake. It follows a 2023 CDFW-funded pilot ($177,872).",
        lead: "Robinson Rancheria Pomo Indians of California",
        funder: "California Natural Resources Agency (Proposition 68)",
        amount: "$903,400",
        status: "Underway",
        statusDetail: "In December 2025, completion was expected in 2026.",
        sources: [
          BRC_REPORT,
          { label: "CDFW on the pilot, Feb 2023", href: "https://wildlife.ca.gov/News/Archive/cdfw-robinson-rancheria-partner-on-pilot-program-to-remove-invasive-carp-goldfish-to-help-clear-lake-hitch" },
        ],
      },
      {
        name: "Hitch tagging study",
        summary: "Tags hitch to learn how they move, which habitat they use, and how well they survive in the Middle Creek watershed.",
        lead: "Habematolel Pomo of Upper Lake",
        funder: "CDFW",
        status: "Underway",
        statusDetail: "Still active going into the 2027 season.",
        sources: [
          { label: "CDFW hitch commitments", href: "https://nrm.dfg.ca.gov/FileHandler.ashx?DocumentID=211161" },
        ],
      },
      {
        name: "Groundwater and stream flow study",
        summary: "Analyzes how groundwater and surface water interact in the Clear Lake watershed. O'Connor Environmental is doing the work.",
        lead: "State Water Resources Control Board",
        funder: "State Water Resources Control Board",
        status: "Underway",
        statusDetail: "The study runs from 2023 through 2027. A draft report is expected in 2027.",
        sources: [
          { label: "State Water Board hitch page", href: "https://waterboards.ca.gov/clearlakehitch/" },
          { label: "CDFW summary, Jan 2026", href: "https://nrm.dfg.ca.gov/FileHandler.ashx?DocumentID=241257" },
        ],
      },
      {
        name: "Adobe Creek hydrology and groundwater monitoring",
        summary: "Monitors stream flow and groundwater along Adobe Creek, one of the main spawning streams.",
        lead: "Big Valley Band of Pomo Indians",
        funder: "California Natural Resources Agency (2023 General Fund)",
        amount: "$150,000",
        status: "Awaiting contract",
        statusDetail: "Listed as awaiting contract in December 2025.",
        sources: [BRC_REPORT],
      },
    ],
  },
  {
    id: "water",
    title: "Lake water quality",
    intro: "Pilot projects and monitoring aimed at the harmful algal blooms and low oxygen that affect the whole lake.",
    projects: [
      {
        name: "Oaks Arm oxygenation pilot",
        summary:
          "Adds oxygen to the deep water of the Oaks Arm to limit the phosphorus release that feeds algal blooms.",
        lead: "UC Davis Tahoe Environmental Research Center",
        funder: "California Natural Resources Agency; U.S. EPA",
        amount: "$1,125,000 (2023) and $1,261,000 (2025) from the state. Federal share not confirmed.",
        status: "Underway",
        statusDetail: "Groundbreaking was celebrated on September 11, 2026.",
        sources: [
          BRC_REPORT,
          STATE_AGREEMENT,
          { label: "State environmental filing, Feb 2026", href: "https://ceqanet.lci.ca.gov/2026020539" },
        ],
      },
      {
        name: "Phosphorus treatment pilot (EutroPHIX)",
        summary: "Applies a lanthanum-modified clay that settles on the lakebed and binds phosphorus before it can feed blooms.",
        lead: "EutroPHIX",
        funder: "California Natural Resources Agency",
        amount: "$3,379,671",
        status: "Underway",
        statusDetail: "The treatment was finished in spring 2026. Follow-up sampling continues.",
        sources: [
          BRC_REPORT,
          { label: "KRCB interview, May 2026", href: "https://www.krcb.org/20260518101037/news-feed/clear-lake-tests-new-phosphorus-treatment-as-algal-blooms-intensify-in-northern-california" },
        ],
      },
      {
        name: "Algae harvesting demonstration",
        summary: "Pumps lake water through a system that removes algae and returns the cleaned water to the lake at Redbud Park.",
        lead: "City of Clearlake, with BlueCycle Technologies",
        funder: "California Natural Resources Agency",
        amount: "$1,021,515",
        status: "Underway",
        statusDetail: "Harvesting began September 21, 2026 for a planned three weeks. No results found yet.",
        sources: [
          { label: "Lake County News, Sept 28, 2026", href: "https://lakeconews.com/en/85437-bluecycle-technologies-harvests-algae-at-redbud-park" },
          { label: "State environmental filing, June 2026", href: "https://ceqanet.lci.ca.gov/2026061121" },
        ],
      },
      {
        name: "LG Sonic buoys",
        summary: "Places 14 ultrasonic buoys in the southern arm of the lake to limit algae near drinking water intakes.",
        lead: "County of Lake",
        funder: "California Natural Resources Agency; federal block grant funds",
        amount: "$404,000 (state), plus more than $1 million in federal and local matching funds",
        status: "Underway",
        statusDetail: "The buoys were installed in September 2026. The first full season of use is 2027.",
        sources: [
          { label: "LG Sonic update, Oct 2026", href: "https://www.lgsonic.com/clear-lake-harmful-algal-bloom-mitigation/" },
          BRC_REPORT,
          { label: "State environmental filing, 2026", href: "https://ceqanet.lci.ca.gov/2026050086" },
        ],
      },
      {
        name: "Clear Lake Cyanotoxin Monitoring Program",
        summary: "Tests the shoreline for cyanotoxins, which guides advisories for swimming, fishing, and drinking water.",
        lead: "Big Valley Band of Pomo Indians and Elem Indian Colony",
        funder: "Tribal and federal sources",
        status: "Underway",
        statusDetail: "Running since 2014.",
        sources: [
          BRC_REPORT,
          { label: "Program page", href: "https://www.bvrancheria.com/clearlakecyanotoxins" },
        ],
      },
    ],
  },
]
