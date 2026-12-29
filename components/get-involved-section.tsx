import Link from "next/link"
import { Telescope, Tag, Phone, TreePine, ExternalLink } from "lucide-react"
import { CLERC_HITCH_PROGRAM_URL, COUNTY_HITCH_PROGRAM_URL, HITCH_OBSERVATION_URL } from "@/lib/links"

const involvementOptions = [
  {
    icon: Telescope,
    title: "Become a Community Scientist",
    description: "Watch a creek during the spring spawning season (February to May) and share what you see. Anyone can submit an observation through CLERC, or you can volunteer for the County's 12-week survey.",
    linkText: "Submit a Hitch Observation",
    href: HITCH_OBSERVATION_URL,
    external: true,
    secondary: { text: "County volunteer survey", href: COUNTY_HITCH_PROGRAM_URL },
  },
  {
    icon: Tag,
    title: "Get a Free Hitch Sticker",
    description: "Pick up your free Clear Lake hitch sticker at the Lake County Water Resources front office in Lakeport. Spread awareness in your community.",
    linkText: "255 N. Forbes St., Room 309",
    href: "https://www.lakecountyca.gov/1450/Clear-Lake-Hitch",
    external: true,
  },
  {
    icon: Phone,
    title: "Report Stranded Hitch",
    description: "If you spot hitch stranded in a dry or disconnected tributary, call immediately. The Hitch Rescue Team responds and relocates fish to safe water. Quick action saves lives.",
    linkText: "Call (707) 263-2344",
    href: "tel:7072632344",
    external: false,
    emphasis: true,
    note: "Permits are required to conduct fish rescues. Always contact the Rescue Team rather than attempting relocation yourself.",
  },
  {
    icon: TreePine,
    title: "Support Lake Rehabilitation",
    description: "Multiple organizations are working to restore Clear Lake's health, from large-scale habitat projects to community shoreline stewardship.",
    linkText: "Blue Ribbon Committee (AB 707)",
    href: "https://resources.ca.gov/Initiatives/Blue-Ribbon-Committee-for-the-Rehabilitation-of-Clear-Lake",
    external: true,
    additionalLinks: [
      { text: "Middle Creek Restoration Project", href: "https://www.lakecountyca.gov/1273/Middle-Creek-Restoration-Project" },
      { text: "Shoreline Stewardship: Invasive Primrose Removal", href: "https://www.lakecountyca.gov/1545/Primrose" },
      { text: "Lake County Land Trust", href: "https://www.lakecountylandtrust.org/" },
      { text: "Tribal EcoRestoration Alliance", href: "https://www.tribalecorestoration.org/" },
    ],
  },
]

const monitoringPrograms: {
  runBy: string
  name: string
  summary: string
  facts: { label: string; value: string }[]
  action: { text: string; href: string }
  more?: { text: string; href: string }
}[] = [
  {
    runBy: "Clear Lake Environmental Research Center (CLERC)",
    name: "Hitch Monitoring Project",
    summary: "Report hitch whenever and wherever you can safely look, through the public survey CLERC built with the Chi Council for the Clear Lake hitch.",
    facts: [
      { label: "Who", value: "Anyone" },
      { label: "Commitment", value: "None. Report whenever you're near a creek" },
      { label: "Training", value: "Not required" },
    ],
    action: { text: "Submit a Hitch Observation", href: HITCH_OBSERVATION_URL },
    more: { text: "About CLERC's program", href: CLERC_HITCH_PROGRAM_URL },
  },
  {
    runBy: "Lake County Water Resources",
    name: "Clear Lake Hitch Public Observation Survey",
    summary: "Trained volunteers check the same assigned sites every week, giving the County consistent data on spawning trends.",
    facts: [
      { label: "Who", value: "Volunteers who apply to the County each year" },
      { label: "Commitment", value: "Weekly visits for 12 weeks, February to May" },
      { label: "Training", value: "Required, free from the County" },
    ],
    action: { text: "Visit the County program", href: COUNTY_HITCH_PROGRAM_URL },
  },
]

export function GetInvolvedSection() {
  return (
    <section id="involved" className="py-20 px-4 md:px-8">
      <div className="max-w-[1100px] mx-auto">
        <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-[var(--lake)] mb-4">
          <span className="h-px w-7 bg-[var(--lake)]" aria-hidden="true" />
          Get Involved
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--text)] mb-2">
          Help Protect the Hitch
        </h2>
        <p className="text-[var(--muted-color)] text-base max-w-[650px] mb-12 leading-relaxed">
          {"There are a few ways to help, and none of them need a permit or a science degree. The most useful for most people is simple: watch a creek during the spring run and report what you see."}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {involvementOptions.map((option) => {
            const Icon = option.icon
            return (
              <div
                key={option.title}
                className={`rounded-2xl p-6 border ${"emphasis" in option && option.emphasis ? "bg-[#fff3d6] border-[var(--amber)]" : "bg-[var(--sand)] border-[var(--border-color)]"}`}
              >
                <Icon className={`w-8 h-8 mb-4 ${"emphasis" in option && option.emphasis ? "text-[var(--amber-text)]" : "text-[var(--lake)]"}`} />
                <h3 className="font-bold text-base mb-2">{option.title}</h3>
                <p className="text-sm text-[var(--muted-color)] leading-relaxed mb-4">{option.description}</p>
                <Link
                  href={option.href}
                  target={option.external ? "_blank" : undefined}
                  rel={option.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--lake)] font-semibold hover:underline"
                >
                  {option.linkText}
                  {option.external && <ExternalLink className="w-3.5 h-3.5" />}
                </Link>
                {"secondary" in option && option.secondary && (
                  <Link
                    href={option.secondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted-color)] hover:text-[var(--lake)] hover:underline"
                  >
                    {option.secondary.text}
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                )}
                {"additionalLinks" in option && option.additionalLinks && (
                  <div className="flex flex-col gap-1.5 mt-2">
                    {option.additionalLinks.map((link: { text: string; href: string }) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--lake)] font-semibold hover:underline"
                      >
                        {link.text}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                  </div>
                )}
                {"note" in option && option.note && (
                  <span className="block text-xs text-[var(--amber-text)] font-semibold mt-2">{option.note}</span>
                )}
              </div>
            )
          })}
        </div>

        <div id="report" className="scroll-mt-24 mt-12 pt-10 border-t border-[var(--border-color)]">
          <h3 className="text-xl font-bold text-[var(--text)] mb-2">Two ways to monitor the hitch</h3>
          <p className="text-[var(--muted-color)] text-sm max-w-[650px] mb-6 leading-relaxed">
            There are two separate public monitoring programs, and you can join either one or both. For a fish stranded
            in a drying creek, call the Hitch Rescue Team at (707) 263-2344 right away.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {monitoringPrograms.map((program) => (
              <div
                key={program.name}
                className="rounded-2xl p-6 border border-[var(--border-color)] bg-white flex flex-col items-start"
              >
                <span className="text-xs font-bold tracking-wide uppercase text-[var(--lake)] mb-1">{program.runBy}</span>
                <h4 className="font-bold text-base text-[var(--text)] mb-2">{program.name}</h4>
                <p className="text-sm text-[var(--muted-color)] leading-relaxed mb-4">{program.summary}</p>
                <dl className="text-sm space-y-2 mb-6">
                  {program.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="inline font-semibold text-[var(--text)]">{fact.label}: </dt>
                      <dd className="inline text-[var(--muted-color)]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={program.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-[var(--lake)] hover:bg-[var(--lake-dark)] transition-colors"
                  >
                    {program.action.text}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  {program.more && (
                    <a
                      href={program.more.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[var(--lake)] font-semibold hover:underline"
                    >
                      {program.more.text}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
