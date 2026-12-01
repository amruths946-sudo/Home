import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  onClose,
  wishlistIds,
  products,
  onRemoveFromWishlist,
  onMoveToCart,
}: WishlistDrawerProps) {
  if (!open) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#EAEAEA]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#EAEAEA] flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[#202020]">
            Wishlist ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-1.5 rounded-lg text-[#202020]/60 hover:text-[#202020] hover:bg-[#F6F6F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {savedProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F6F6F4] flex items-center justify-center text-[#174D2C] mb-4">
              <Heart className="w-6 h-6" strokeWidth={1.6} />
            </div>
            <p className="font-display text-base font-semibold text-[#202020]">
              No saved pieces yet
            </p>
            <p className="text-xs text-[#202020]/65 mt-1.5 max-w-xs">
              Tap the heart icon on any furniture piece to curate your room moodboard.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-5 border-b border-[#EAEAEA] last:border-b-0"
              >
                <div className="w-24 h-20 rounded-lg bg-[#F6F6F4] overflow-hidden shrink-0">
                  <ProductVisual product={product} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#202020]/55">
                        {product.categoryLabel}
                      </p>
                      <h3 className="font-display text-sm font-semibold text-[#202020] leading-snug">
                        {product.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveFromWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="text-[#202020]/45 hover:text-[#202020] cursor-pointer p-0.5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#174D2C] tabular-nums">
                      ${product.price.toLocaleString()}
                    </p>
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#174D2C] hover:bg-[#123B24] text-white text-xs font-semibold cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
