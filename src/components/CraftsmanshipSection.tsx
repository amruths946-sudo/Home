import { HERO_IMAGE } from '../data/catalog';

interface CraftsmanshipSectionProps {
  onOpenContact: () => void;
}

export function CraftsmanshipSection({ onOpenContact }: CraftsmanshipSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#174D2C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Story & Craft Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium text-[#F7C843] tracking-wide">
              About Our Studio · Architectural Joinery
            </p>

            <h2
              className="font-display font-semibold text-white leading-tight tracking-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.65rem)',
                textWrap: 'balance',
              }}
            >
              Built from Kiln-Dried Timber and Quiet Material Integrity
            </h2>

            <p className="text-base text-white/85 leading-relaxed">
              Every piece is engineered in small studio runs using sustainably harvested European
              white oak, American smoked walnut, and heavyweight Belgian textiles. By bypassing
              multi-tier wholesale markups, we deliver museum-grade construction directly to your
              residence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-white/15">
              <div>
                <p className="font-display text-2xl font-bold text-[#F7C843] tabular-nums">75,000+</p>
                <p className="text-xs text-white/80 mt-1">Martindale rub cycles on mohair velvet</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F7C843] tabular-nums">7–9%</p>
                <p className="text-xs text-white/80 mt-1">Precision kiln-dried hardwood moisture</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F7C843] tabular-nums">100%</p>
                <p className="text-xs text-white/80 mt-1">FSC-certified European &amp; US timber</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center bg-[#F7C843] hover:bg-[#e8b832] text-[#202020] font-semibold text-sm px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                Request Material Swatches
              </button>
            </div>
          </div>

          {/* Right: Editorial Image + Attributable Client Proof */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#123B24] border border-white/15">
              <img
                src={HERO_IMAGE}
                alt="Architectural living space furnished with custom forest green velvet seating and solid oak joinery"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <blockquote className="p-6 rounded-xl bg-[#123B24] border border-white/15">
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                “Replacing speculative showroom furniture with Fix Your Home’s Oslo sofas and Korsør
                walnut dining tables cut our residential fit-out lead times from sixteen weeks to
                ten days—with zero punch-list joinery defects across four townhouses.”
              </p>
              <footer className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/75">
                <span className="font-semibold text-white">Claire Lindqvist</span>
                <span aria-hidden="true">·</span>
                <span>Principal Architect, Studio Nord (Stockholm)</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
