import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import type { Product } from '../types/store';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreCategories: () => void;
  featuredProduct: Product;
  onQuickViewProduct: (product: Product) => void;
}

export function HeroSection({
  onShopNow,
  onExploreCategories,
  featuredProduct,
  onQuickViewProduct,
}: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="home" className="bg-[#F6F6F4] border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs sm:text-sm font-medium text-[#174D2C] tracking-wide mb-4">
              Autumn Architectural Collection · Solid Timber &amp; Mohair Velvet
            </p>

            <h1
              className="font-display font-bold text-[#202020] leading-[1.12] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)',
                textWrap: 'balance',
              }}
            >
              Timeless Form for Quiet Architectural Living
            </h1>

            <p className="text-base text-[#202020]/75 leading-relaxed max-w-lg mb-8">
              Handcrafted solid oak seating, smoked walnut tables, and honed alabaster lighting
              proportioned to anchor modern residential spaces for decades.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex items-center gap-2.5 bg-[#174D2C] hover:bg-[#123B24] text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D2C]"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreCategories}
                className="inline-flex items-center justify-center bg-white hover:bg-[#EAEAEA]/60 text-[#202020] font-medium text-sm px-6 py-3.5 rounded-lg border border-[#202020]/15 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174D2C]"
              >
                Explore Categories
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EAEAEA] flex items-center gap-6 text-xs text-[#202020]/70">
              <span>FSC-Certified Hardwoods</span>
              <span aria-hidden="true">·</span>
              <span>White-Glove Assembly</span>
              <span aria-hidden="true">·</span>
              <span>30-Day Home Trial</span>
            </div>
          </div>

          {/* Right Dominant Hero Visual */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full min-h-[320px] sm:min-h-[420px] lg:min-h-[500px] rounded-xl overflow-hidden bg-[#EAEAEA]">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Sunlit architectural living room with deep forest green velvet sofa and sculpted solid white oak coffee table"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-[#174D2C] flex items-center justify-center p-8 text-white">
                  <p className="font-display text-xl font-semibold">
                    Oslo Forest Velvet &amp; Solid Oak Living Collection
                  </p>
                </div>
              )}

              {/* Subtle Measured Contrast Scrim + Featured Room Piece Link */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="text-white">
                  <p className="text-xs text-white/80 mb-0.5">Featured in this space</p>
                  <p className="font-display text-base sm:text-lg font-semibold">
                    {featuredProduct.name}
                  </p>
                  <p className="text-sm text-[#F7C843] font-medium tabular-nums">
                    ${featuredProduct.price.toLocaleString()} · {featuredProduct.materialLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onQuickViewProduct(featuredProduct)}
                  className="self-start sm:self-auto bg-white hover:bg-[#F7C843] text-[#202020] font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Inspect Piece
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Architectural Trust Strip */}
      <div className="bg-white border-t border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              title: '10-Year Structural Warranty',
              detail: 'Mortise-and-tenon hardwood frames',
            },
            {
              title: 'FSC-Certified Timber',
              detail: 'Responsibly sourced European oak & walnut',
            },
            {
              title: 'Complimentary Delivery',
              detail: 'White-glove room placement over $1,500',
            },
            {
              title: '25% First-Order Benefit',
              detail: 'Apply code WELCOME25 at checkout',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <CheckCircle2
                className="w-4 h-4 text-[#174D2C] shrink-0 mt-0.5"
                strokeWidth={2}
              />
              <div>
                <p className="text-sm font-semibold text-[#202020]">{item.title}</p>
                <p className="text-xs text-[#202020]/65 mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
