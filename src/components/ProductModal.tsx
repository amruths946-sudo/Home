import { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, finishId: string, quantity: number) => void;
}

export function ProductModal({
  product,
  onClose,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [selectedFinishId, setSelectedFinishId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedFinishId(product.finishes[0]?.id ?? '');
      setQuantity(1);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeFinish =
    product.finishes.find((f) => f.id === selectedFinishId) ?? product.finishes[0];
  const unitPrice = product.price + (activeFinish?.priceDelta ?? 0);
  const isWishlisted = wishlistIds.includes(product.id);

  const handleAdd = () => {
    onAddToCart(product.id, activeFinish.id, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="bg-white rounded-2xl border border-[#EAEAEA] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: 4:3 Studio Visual */}
          <div className="md:col-span-6 bg-[#F6F6F4] p-6 sm:p-8 flex flex-col justify-between">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F6F6F4]">
              <ProductVisual product={product} selectedFinishId={activeFinish?.id} />
            </div>

            <div className="mt-6 pt-4 border-t border-[#EAEAEA] space-y-2 text-xs text-[#202020]/70">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#174D2C] shrink-0" />
                <span>{product.leadTime} · Free white-glove delivery over $1,500</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#174D2C] shrink-0" />
                <span>10-year joinery warranty &amp; 30-day home trial</span>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="text-xs uppercase tracking-wider text-[#202020]/55">
                  {product.categoryLabel} · {product.availability}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product details"
                  className="p-1.5 -mr-1.5 -mt-1.5 rounded-lg text-[#202020]/60 hover:text-[#202020] hover:bg-[#F6F6F4] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2
                id="pdp-title"
                className="font-display text-2xl font-semibold text-[#202020] mt-2 leading-tight"
              >
                {product.name}
              </h2>

              <p className="font-display text-2xl font-bold text-[#174D2C] mt-3 tabular-nums">
                ${unitPrice.toLocaleString()}
              </p>

              <p className="text-sm text-[#202020]/75 leading-relaxed mt-4">
                {product.description}
              </p>

              {/* Dimensions */}
              <div className="mt-5 py-3 px-4 rounded-lg bg-[#F6F6F4] border border-[#EAEAEA]">
                <p className="text-[11px] uppercase tracking-wider text-[#202020]/55">Dimensions</p>
                <p className="text-xs font-medium text-[#202020] mt-0.5 tabular-nums">
                  {product.dimensions}
                </p>
              </div>

              {/* Finish Swatches */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#202020] mb-2.5">
                  Finish: <span className="font-normal text-[#202020]/70">{activeFinish?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.finishes.map((finish) => {
                    const selected = finish.id === activeFinish?.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinishId(finish.id)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#174D2C] bg-[#174D2C]/5 text-[#174D2C]'
                            : 'border-[#EAEAEA] hover:border-[#202020]/30 text-[#202020]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: finish.swatchHex }}
                        />
                        <span>{finish.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Care Note */}
              <p className="mt-5 text-xs text-[#202020]/60 leading-relaxed">
                <strong className="font-semibold text-[#202020]/80">Care:</strong> {product.careNote}
              </p>
            </div>

            {/* Quantity Stepper + Buy CTAs */}
            <div className="mt-6 pt-5 border-t border-[#EAEAEA] flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-[#EAEAEA] rounded-lg bg-[#F6F6F4]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#202020] hover:text-[#174D2C] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#202020] hover:text-[#174D2C] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 min-w-[160px] h-10 px-5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#F7C843] text-[#202020]'
                    : 'bg-[#174D2C] hover:bg-[#123B24] text-white'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <span>Add to Cart · ${(unitPrice * quantity).toLocaleString()}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#174D2C] border-[#174D2C] text-white'
                    : 'border-[#EAEAEA] text-[#202020] hover:border-[#174D2C] hover:text-[#174D2C]'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
