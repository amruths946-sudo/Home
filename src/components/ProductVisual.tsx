import { useState } from 'react';
import { Armchair } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductVisualProps {
  product: Product;
  selectedFinishId?: string;
  className?: string;
}

export function ProductVisual({ product, selectedFinishId, className = '' }: ProductVisualProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (product.svgVariant === 'writing-desk') {
    const isForest = !selectedFinishId || selectedFinishId === 'smoked-oak-forest-leather';
    const blotterColor = isForest ? '#174D2C' : '#9C6644';
    const woodTop = isForest ? '#5E4636' : '#C8AD8D';
    const woodSide = isForest ? '#463326' : '#A98D6C';
    const woodEdge = isForest ? '#775B48' : '#DBC2A4';

    return (
      <div
        className={`relative w-full h-full bg-[#F6F6F4] flex items-center justify-center overflow-hidden ${className}`}
        role="img"
        aria-label={`${product.name} studio illustration`}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-[82%] h-[82%] drop-shadow-[0_18px_24px_rgba(32,32,32,0.10)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft floor shadow */}
          <ellipse cx="200" cy="238" rx="135" ry="16" fill="#E3E1DC" />

          {/* Rear architectural legs */}
          <path d="M98 142 L92 226 L101 228 L108 144 Z" fill={woodSide} />
          <path d="M294 142 L300 226 L291 228 L284 144 Z" fill={woodSide} />

          {/* Under-apron & dual soft-close drawers */}
          <rect x="78" y="132" width="244" height="26" rx="2" fill={woodSide} />
          <rect x="88" y="137" width="106" height="16" rx="1.5" fill={woodTop} stroke={woodEdge} strokeWidth="0.8" />
          <rect x="206" y="137" width="106" height="16" rx="1.5" fill={woodTop} stroke={woodEdge} strokeWidth="0.8" />
          {/* Brushed brass pulls */}
          <rect x="132" y="143.5" width="18" height="3" rx="1.5" fill="#C9A86A" />
          <rect x="250" y="143.5" width="18" height="3" rx="1.5" fill="#C9A86A" />

          {/* Front sculptural legs */}
          <path d="M84 134 L75 234 L86 236 L96 136 Z" fill={woodTop} />
          <path d="M316 134 L325 234 L314 236 L304 136 Z" fill={woodTop} />

          {/* Chamfered tabletop */}
          <path d="M56 124 L94 96 L306 96 L344 124 L344 133 L56 133 Z" fill={woodTop} />
          <path d="M56 124 L94 96 L306 96 L344 124 Z" fill={woodEdge} />
          <rect x="56" y="124" width="288" height="9" rx="1.5" fill={woodTop} />

          {/* Flush-inlaid saddle leather blotter */}
          <path d="M132 120 L146 105 L254 105 L268 120 Z" fill={blotterColor} />

          {/* Minimalist brass desk task tray & vessel accent */}
          <rect x="282" y="109" width="26" height="4" rx="1" fill="#C9A86A" />
          <circle cx="104" cy="111" r="7" fill="#EAEAEA" stroke="#D5D2CA" strokeWidth="1" />
          <rect x="97" y="100" width="14" height="11" rx="2" fill="#EAEAEA" />
        </svg>
      </div>
    );
  }

  if (!product.image || imageFailed) {
    return (
      <div
        className={`w-full h-full bg-[#F6F6F4] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-full bg-white border border-[#EAEAEA] flex items-center justify-center text-[#174D2C] mb-3">
          <Armchair className="w-7 h-7" strokeWidth={1.5} />
        </div>
        <p className="font-display text-sm font-semibold text-[#202020]">{product.name}</p>
        <p className="text-xs text-[#202020]/60 mt-1">{product.materialLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`w-full h-full object-cover object-center ${className}`}
    />
  );
}
