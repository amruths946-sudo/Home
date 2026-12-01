import { Armchair, Phone } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { CategoryId } from '../types/store';

interface FooterProps {
  brandName: string;
  onNavigate: (sectionId: string, category?: CategoryId) => void;
  onShowSocialToast: (network: string) => void;
}

export function Footer({ brandName, onNavigate, onShowSocialToast }: FooterProps) {
  return (
    <footer className="bg-[#123B24] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#174D2C] border border-white/15 text-[#F7C843] flex items-center justify-center shrink-0">
                <Armchair className="w-4 h-4" strokeWidth={1.9} />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {brandName}
              </span>
            </div>
            <p className="text-xs text-white/75 leading-relaxed max-w-xs">
              Architectural solid wood seating, dining tables, and carved alabaster lighting crafted
              for quiet modern homes.
            </p>
            <a
              href="tel:+123456789"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#F7C843] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="tabular-nums">+123-456-789</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="font-display text-sm font-semibold text-white mb-3.5">Explore</p>
            <ul className="space-y-2 text-xs text-white/75">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Shop Collection', id: 'shop' },
                { label: 'About Us', id: 'about' },
                { label: 'Design Journal', id: 'blog' },
                { label: 'Contact Us', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#F7C843] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <p className="font-display text-sm font-semibold text-white mb-3.5">Categories</p>
            <ul className="space-y-2 text-xs text-white/75">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', cat.id)}
                    className="hover:text-[#F7C843] transition-colors cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom & Social Column */}
          <div className="space-y-3.5">
            <p className="font-display text-sm font-semibold text-white">Showroom</p>
            <p className="text-xs text-white/75 leading-relaxed">
              420 Mercer Architectural Row
              <br />
              New York, NY 10013
              <br />
              Mon–Sat: 10:00 AM – 6:30 PM
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-white/80">
              {['Facebook', 'Instagram', 'Pinterest', 'YouTube', 'X'].map((network) => (
                <button
                  key={network}
                  type="button"
                  onClick={() => onShowSocialToast(network)}
                  className="hover:text-[#F7C843] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {network}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <p>First-order code: WELCOME25 (25% off)</p>
        </div>
      </div>
    </footer>
  );
}
