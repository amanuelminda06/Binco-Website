import { locations } from "@/lib/data";

export default function ReachSection() {
  return (
    <section id="reach" className="bg-light-surface-container-low py-section-mobile md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter-xl items-center">
          <div className="md:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-deep-green uppercase tracking-wider">National Footprint</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Extensive reach / Regional expertise</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">Our depots combine local knowledge with national scale.</p>
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              {locations.map((loc) => (
                <div key={loc.name} className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${loc.isHq ? "bg-red-accent" : "bg-bright-green"}`} aria-hidden="true" />
                  <div>
                    <p className="font-title text-[16px] md:text-title-lg text-light-on-surface leading-tight">{loc.name}</p>
                    <p className="font-label text-label-md text-light-on-surface-variant">{loc.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-4 md:p-gutter-xl">
              <svg viewBox="0 0 640 500" className="w-full h-auto" role="img" aria-label="Map of Ethiopia showing Binco depots">
                <path d="M210,45 L285,38 L335,62 L390,118 L438,162 L495,180 L558,215 L605,245 L562,285 L515,325 L475,385 L410,418 L345,422 L275,445 L215,435 L165,410 L118,375 L78,332 L62,272 L95,220 L115,155 L145,105 L182,65 Z" fill="#F0F4F6" stroke="#00521F" strokeWidth="3" strokeLinejoin="round" />
                <g stroke="#008200" strokeWidth="2" strokeDasharray="5 5" opacity="0.7">
                  {locations.filter((l) => !l.isHq).map((l) => (
                    <line key={l.name} x1={255} y1={245} x2={l.x} y2={l.y} />
                  ))}
                </g>
                {locations.filter((l) => !l.isHq).map((l) => (
                  <g key={l.name}>
                    <circle cx={l.x} cy={l.y} r="7" fill="#008200" stroke="#FFFFFF" strokeWidth="2" />
                    <text x={l.x + 14} y={l.y + 5} fontFamily="Instrument Sans, sans-serif" fontSize="14" fontWeight="600" fill="#181C1E">{l.name}</text>
                  </g>
                ))}
                <g>
                  <circle cx="255" cy="245" r="10" fill="#E30613" stroke="#FFFFFF" strokeWidth="3" />
                  <text x="145" y="242" fontFamily="Red Hat Text, sans-serif" fontSize="15" fontWeight="700" fill="#00521F">Addis Ababa</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
