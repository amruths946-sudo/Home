import { useState } from 'react';
import { Check, Eye, Heart, RotateCcw, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { CategoryId, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ShopSectionProps {
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, finishId: string) => void;
  onOpenProductModal: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type MaterialFilterId = 'all' | 'oak' | 'walnut' | 'upholstery' | 'linen-ash' | 'stone-brass';
type PricePresetId = 'all' | 'under-1500' | '1500-2500' | '2500-plus';

const MAX_CATALOG_PRICE = 4000;
const MIN_CATALOG_PRICE = 500;

const MATERIAL_FILTERS: Array<{
  id: MaterialFilterId;
  label: string;
  keywords: string[];
}> = [
  { id: 'all', label: 'All Materials', keywords: [] },
  { id: 'oak', label: 'Solid Oak', keywords: ['oak'] },
  { id: 'walnut', label: 'Walnut', keywords: ['walnut'] },
  { id: 'upholstery', label: 'Velvet & Bouclé', keywords: ['velvet', 'bouclé'] },
  { id: 'linen-ash', label: 'Ash & Linen', keywords: ['ash', 'linen'] },
  { id: 'stone-brass', label: 'Alabaster & Brass', keywords: ['alabaster', 'brass'] },
];

const PRICE_PRESETS: Array<{
  id: PricePresetId;
  label: string;
  min: number;
  max: number;
}> = [
  { id: 'all', label: 'Any Price', min: 0, max: MAX_CATALOG_PRICE },
  { id: 'under-1500', label: 'Under $1,500', min: 0, max: 1499 },
  { id: '1500-2500', label: '$1,500 – $2,500', min: 1500, max: 2500 },
  { id: '2500-plus', label: '$2,500+', min: 2501, max: MAX_CATALOG_PRICE },
];

function matchesMaterial(product: Product, materialId: MaterialFilterId): boolean {
  if (materialId === 'all') return true;
  const spec = MATERIAL_FILTERS.find((m) => m.id === materialId);
  if (!spec) return true;
  const haystack = [
    product.materialLabel,
    ...product.finishes.map((f) => `${f.name} ${f.material}`),
  ]
    .join(' ')
    .toLowerCase();
  return spec.keywords.some((kw) => haystack.includes(kw));
}

export function ShopSection({
  products,
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOpenProductModal,
}: ShopSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialFilterId>('all');
  const [pricePreset, setPricePreset] = useState<PricePresetId>('all');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [filtersExpanded, setFiltersExpanded] = useState<boolean>(true);
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activePreset = PRICE_PRESETS.find((p) => p.id === pricePreset) ?? PRICE_PRESETS[0];

  const visibleProducts = products
    .filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (!matchesMaterial(p, selectedMaterial)) return false;

      const activeFinishId = selectedFinishes[p.id] ?? p.finishes[0]?.id;
      const activeFinish = p.finishes.find((f) => f.id === activeFinishId) ?? p.finishes[0];
      const effectivePrice = p.price + (activeFinish?.priceDelta ?? 0);

      if (pricePreset !== 'all') {
        if (effectivePrice < activePreset.min || effectivePrice > activePreset.max) {
          return false;
        }
      }
      if (effectivePrice > maxPrice) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return a.featuredOrder - b.featuredOrder;
    });

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedMaterial !== 'all' ||
    pricePreset !== 'all' ||
    maxPrice < MAX_CATALOG_PRICE;

  const handleResetFilters = () => {
    onSelectCategory('all');
    setSelectedMaterial('all');
    setPricePreset('all');
    setMaxPrice(MAX_CATALOG_PRICE);
    setSortBy('featured');
  };

  const handleSelectPricePreset = (preset: (typeof PRICE_PRESETS)[number]) => {
    setPricePreset(preset.id);
    setMaxPrice(preset.max);
  };

  const handleQuickAdd = (product: Product) => {
    const activeFinishId =
      selectedFinishes[product.id] ?? product.finishes[0]?.id ?? 'default';
    onAddToCart(product.id, activeFinishId);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  return (
    <section id="categories" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Curated Categories Strip */}
        <div className="mb-12 sm:mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-medium text-[#174D2C] mb-1.5">Curated Rooms</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#202020] tracking-tight">
                Browse by Space
              </h2>
            </div>
            <p className="text-sm text-[#202020]/65 max-w-md">
              Select a room category to refine the collection below, or inspect every architectural piece at once.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? products.length
                  : products.filter((p) => p.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#174D2C] ${
                    isSelected
                      ? 'bg-[#174D2C] text-white border-[#174D2C]'
                      : 'bg-[#F6F6F4] text-[#202020] border-[#EAEAEA] hover:border-[#174D2C]/50'
                  }`}
                >
                  <p className="font-display text-sm font-semibold whitespace-nowrap truncate">
                    {cat.label}
                  </p>
                  <p
                    className={`text-xs mt-1 tabular-nums ${
                      isSelected ? 'text-white/80' : 'text-[#202020]/60'
                    }`}
                  >
                    {count} {count === 1 ? 'piece' : 'pieces'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Shop Grid Header & Controls */}
        <div id="shop" className="pt-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#202020] tracking-tight">
                Featured Furniture Collection
              </h2>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                <p className="text-sm text-[#202020]/65 tabular-nums">
                  Showing {visibleProducts.length}{' '}
                  {visibleProducts.length === 1 ? 'piece' : 'pieces'}
                  {selectedCategory !== 'all'
                    ? ` in ${CATEGORIES.find((c) => c.id === selectedCategory)?.label}`
                    : ''}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#174D2C] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset filters</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Interactive Segmented Category Tabs */}
              <div
                className="flex items-center gap-1 p-1 bg-[#F6F6F4] rounded-lg border border-[#EAEAEA] overflow-x-auto max-w-full"
                role="tablist"
                aria-label="Filter collection by room"
              >
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#174D2C] font-semibold shadow-xs'
                          : 'text-[#202020]/70 hover:text-[#202020]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Filter Drawer Toggle */}
              <button
                type="button"
                onClick={() => setFiltersExpanded((prev) => !prev)}
                aria-expanded={filtersExpanded}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filtersExpanded
                    ? 'bg-[#174D2C] text-white border-[#174D2C]'
                    : 'bg-[#F6F6F4] text-[#202020] border-[#EAEAEA] hover:border-[#174D2C]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Price &amp; Material</span>
              </button>

              {/* Sort Select */}
              <label className="flex items-center gap-2 text-xs text-[#202020]/70 shrink-0">
                <span className="sr-only">Sort products</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-[#F6F6F4] border border-[#EAEAEA] rounded-lg px-3 py-2 text-xs font-medium text-[#202020] focus:outline-none focus:border-[#174D2C] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          {/* Filter by Material & Filter by Price Toolbar */}
          {filtersExpanded && (
            <div className="py-5 px-5 mt-5 mb-8 rounded-xl bg-[#F6F6F4] border border-[#EAEAEA] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Filter by Material */}
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-[#202020] mb-2.5">
                  Filter by Material
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter furniture by material"
                >
                  {MATERIAL_FILTERS.map((material) => {
                    const active = selectedMaterial === material.id;
                    return (
                      <button
                        key={material.id}
                        type="button"
                        onClick={() => setSelectedMaterial(material.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#174D2C] text-white border-[#174D2C]'
                            : 'bg-white text-[#202020]/80 border-[#EAEAEA] hover:border-[#174D2C]/50 hover:text-[#202020]'
                        }`}
                      >
                        {material.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filter by Price */}
              <div className="lg:col-span-6 lg:border-l lg:border-[#EAEAEA] lg:pl-6">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="text-xs font-semibold text-[#202020]">Filter by Price</p>
                  <span className="text-xs font-semibold text-[#174D2C] tabular-nums">
                    {maxPrice >= MAX_CATALOG_PRICE
                      ? 'Up to $4,000+'
                      : `Up to $${maxPrice.toLocaleString()}`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {PRICE_PRESETS.map((preset) => {
                    const active = pricePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPricePreset(preset)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#174D2C] text-white border-[#174D2C]'
                            : 'bg-white text-[#202020]/80 border-[#EAEAEA] hover:border-[#174D2C]/50 hover:text-[#202020]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-[#202020]/55 tabular-nums shrink-0">
                    ${MIN_CATALOG_PRICE}
                  </span>
                  <input
                    type="range"
                    aria-label="Maximum furniture price"
                    min={MIN_CATALOG_PRICE}
                    max={MAX_CATALOG_PRICE}
                    step={50}
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(Number(e.target.value));
                      setPricePreset('all');
                    }}
                    className="w-full h-1.5 bg-[#EAEAEA] rounded-lg appearance-none cursor-pointer accent-[#174D2C]"
                  />
                  <span className="text-[11px] text-[#202020]/55 tabular-nums shrink-0">
                    ${MAX_CATALOG_PRICE.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 3-Column Uniform Product Grid or Filtered Empty State */}
          {visibleProducts.length === 0 ? (
            <div className="py-14 px-6 rounded-xl bg-[#F6F6F4] border border-[#EAEAEA] text-center space-y-3 mt-6">
              <p className="font-display text-lg font-semibold text-[#202020]">
                No pieces match the selected material and price range
              </p>
              <p className="text-sm text-[#202020]/65 max-w-md mx-auto">
                Widen your budget ceiling or switch back to all materials to view the full catalog.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#174D2C] hover:bg-[#123B24] text-white text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
              {visibleProducts.map((product) => {
              const activeFinishId =
                selectedFinishes[product.id] ?? product.finishes[0]?.id ?? '';
              const activeFinish =
                product.finishes.find((f) => f.id === activeFinishId) ??
                product.finishes[0];
              const displayPrice = product.price + (activeFinish?.priceDelta ?? 0);
              const isWishlisted = wishlistIds.includes(product.id);
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white rounded-xl border border-[#EAEAEA] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)]"
                >
                  {/* 4:3 Studio Product Backdrop */}
                  <div className="relative aspect-[4/3] bg-[#F6F6F4] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onOpenProductModal(product)}
                      className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#174D2C]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ProductVisual
                        product={product}
                        selectedFinishId={activeFinishId}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Top Corner Actions */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenProductModal(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="w-9 h-9 rounded-full bg-white/95 border border-[#EAEAEA] text-[#202020] hover:text-[#174D2C] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4" strokeWidth={1.8} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isWishlisted
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                        }
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                          isWishlisted
                            ? 'bg-[#174D2C] border-[#174D2C] text-white'
                            : 'bg-white/95 border-[#EAEAEA] text-[#202020] hover:text-[#174D2C]'
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          strokeWidth={1.8}
                          fill={isWishlisted ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Identical Card Metadata & Actions */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] uppercase tracking-wider text-[#202020]/55 mb-1.5">
                        <span>
                          {product.categoryLabel} · {product.materialLabel}
                        </span>
                        <span className="normal-case tracking-normal font-medium text-[#174D2C] shrink-0">
                          {product.availability}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-semibold text-[#202020] leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenProductModal(product)}
                          className="text-left hover:text-[#174D2C] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      {/* Interactive Finish Swatches */}
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                          {product.finishes.map((finish) => {
                            const selected = finish.id === activeFinishId;
                            return (
                              <button
                                key={finish.id}
                                type="button"
                                onClick={() =>
                                  setSelectedFinishes((prev) => ({
                                    ...prev,
                                    [product.id]: finish.id,
                                  }))
                                }
                                title={finish.name}
                                aria-label={`Select ${finish.name} finish`}
                                className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                                  selected
                                    ? 'ring-2 ring-offset-2 ring-[#174D2C] border-[#202020]/30 scale-105'
                                    : 'border-[#202020]/20 hover:scale-105'
                                }`}
                                style={{ backgroundColor: finish.swatchHex }}
                              />
                            );
                          })}
                        </div>
                        <span className="text-xs text-[#202020]/60 truncate">
                          {activeFinish?.name}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EAEAEA] flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[15px] font-semibold text-[#202020] tabular-nums">
                          ${displayPrice.toLocaleString()}
                        </p>
                        <p className="text-[11px] text-[#202020]/55">{product.leadTime}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                          isJustAdded
                            ? 'bg-[#F7C843] text-[#202020]'
                            : 'bg-[#174D2C] hover:bg-[#123B24] text-white'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2.3} />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.9} />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
