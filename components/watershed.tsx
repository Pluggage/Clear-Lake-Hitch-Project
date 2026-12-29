import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { STATUS_COLOR, STATUS_LABEL, type CreekMapStatus } from "@/app/map/map-places"
import { WatershedMapLoader } from "@/components/watershed-map-loader"

export function Watershed() {
  return (
    <section id="watershed" className="py-20 px-4 md:px-8 bg-[var(--sand)]">
      <div className="max-w-[1100px] mx-auto">
        <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-[var(--lake)] mb-4">
          <span className="h-px w-7 bg-[var(--lake)]" aria-hidden="true" />
          Watershed
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-[var(--text)] mb-2">The Clear Lake watershed at a glance</h2>
        <p className="text-[var(--muted-color)] text-base max-w-[680px] mb-8 leading-relaxed">
          The hitch spawn in some 27 creeks around Clear Lake, but a handful, Kelsey and Adobe above all, carry most
          of the run. Each dot marks where a creek meets the lake, colored by its recent spawning status. Pick a creek
          to see how it&apos;s doing.
        </p>

        <WatershedMapLoader />

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5 text-xs text-[var(--muted-color)]">
          {(Object.keys(STATUS_LABEL) as CreekMapStatus[]).map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: STATUS_COLOR[s] }} aria-hidden="true" />
              {STATUS_LABEL[s]}
            </span>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--lake)] text-white text-sm font-semibold hover:bg-[var(--lake-dark)] transition-colors"
          >
            Open the full interactive map <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
