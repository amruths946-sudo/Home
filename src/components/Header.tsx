import { useEffect, useRef, useState } from 'react';
import {
  Armchair,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import type { CategoryId, Product, UserProfile } from '../types/store';

interface HeaderProps {
  brandName: string;
  activeSection: string;
  onNavigate: (sectionId: string, category?: CategoryId) => void;
  cartCount: number;
  wishlistCount: number;
  user: UserProfile | null;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: (initialMode?: 'login' | 'register') => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onShowSocialToast: (network: string) => void;
}

const NAV_LINKS: Array<{ label: string; id: string }> = [
  { label: 'Home', id: 'home' },
  { label: 'Shop', id: 'shop' },
  { label: 'Categories', id: 'categories' },
  { label: 'About Us', id: 'about' },
  { label: 'Contact Us', id: 'contact' },
  { label: 'Blog', id: 'blog' },
];

export function Header({
  brandName,
  activeSection,
  onNavigate,
  cartCount,
  wishlistCount,
  user,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  products,
  onSelectProduct,
  onShowSocialToast,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const filteredProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.materialLabel.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products.slice(0, 4);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#EAEAEA]">
      {/* Level 1: Top Announcement Bar */}
      <div className="bg-[#123B24] text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-xs">
          {/* Left: Phone */}
          <a
            href="tel:+123456789"
            className="flex items-center gap-2 text-white/90 hover:text-[#F7C843] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
          >
            <Phone className="w-3.5 h-3.5 text-[#F7C843]" strokeWidth={1.8} />
            <span className="tabular-nums">Call Us: +123-456-789</span>
          </a>

          {/* Center: 25% OFF Promo */}
          <div className="flex items-center gap-1.5 text-white/95 whitespace-nowrap">
            <span>Sign up and GET 25% OFF for your first order.</span>
            <button
              type="button"
              onClick={() => onOpenAccount('register')}
              className="font-semibold text-[#F7C843] underline underline-offset-4 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
            >
              Sign up now
            </button>
          </div>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-3 shrink-0" aria-label="Social media channels">
            <button
              type="button"
              onClick={() => onShowSocialToast('Facebook')}
              aria-label="Follow on Facebook"
              className="text-white/85 hover:text-[#F7C843] transition-colors p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.6v8h3.4z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onShowSocialToast('Instagram')}
              aria-label="Follow on Instagram"
              className="text-white/85 hover:text-[#F7C843] transition-colors p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onShowSocialToast('Pinterest')}
              aria-label="Follow on Pinterest"
              className="text-white/85 hover:text-[#F7C843] transition-colors p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.2 2C6.8 2 4 5.8 4 9.1c0 2 .8 3.8 2.4 4.5.3.1.5 0 .6-.3l.3-1.1c.1-.3 0-.4-.2-.7-.5-.6-.8-1.4-.8-2.4 0-3 2.3-5.7 5.9-5.7 3.2 0 5 2 5 4.6 0 3.5-1.5 6.4-3.8 6.4-1.2 0-2.2-1-1.9-2.3.4-1.5 1.1-3.2 1.1-4.3 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.4c-.4 1.8-.1 4.1 0 4.3 0 .1.2.2.3.1.1-.1 1.6-2 2.1-3.9l.8-3.1c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.4-3.5 6.4-8.1C20.5 5.4 17.2 2 12.2 2z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onShowSocialToast('YouTube')}
              aria-label="Follow on YouTube"
              className="text-white/85 hover:text-[#F7C843] transition-colors p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 7s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C16.3 3.4 12 3.4 12 3.4h0s-4.3 0-7.7.3c-.5.1-1.5.1-2.4 1C1.2 5.4 1 7 1 7S.8 8.9.8 10.8v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 7.5.3 7.5.3s4.3 0 7.7-.3c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.7 14.8V8.4l6.2 3.2-6.2 3.2z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onShowSocialToast('X')}
              aria-label="Follow on X"
              className="text-white/85 hover:text-[#F7C843] transition-colors p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C843] rounded"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Level 2: Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Mobile Menu Button + Brand Mark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 -ml-2 text-[#202020] hover:text-[#174D2C] transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#174D2C] rounded"
          >
            <span className="w-8 h-8 rounded-lg bg-[#174D2C] text-white flex items-center justify-center shrink-0">
              <Armchair className="w-4 h-4" strokeWidth={1.9} />
            </span>
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#202020]">
              {brandName}
            </span>
          </a>
        </div>

        {/* Center: Primary Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#202020]/80"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#174D2C] rounded ${
                  isActive
                    ? 'text-[#174D2C] font-semibold'
                    : 'hover:text-[#174D2C]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#174D2C] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Interactive Utility Icons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle product search"
            aria-expanded={searchOpen}
            className={`min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#174D2C] ${
              searchOpen
                ? 'bg-[#174D2C] text-white'
                : 'text-[#202020] hover:bg-[#F6F6F4] hover:text-[#174D2C]'
            }`}
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center text-[#202020] hover:bg-[#F6F6F4] hover:text-[#174D2C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#174D2C]"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.8} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#174D2C] text-white text-[10px] font-semibold tabular-nums flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative min-w-[40px] min-h-[40px] rounded-lg flex items-center justify-center text-[#202020] hover:bg-[#F6F6F4] hover:text-[#174D2C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#174D2C]"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F7C843] text-[#202020] text-[10px] font-bold tabular-nums flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenAccount(user ? 'login' : 'login')}
            aria-label={user ? `Account for ${user.name}` : 'Open user account'}
            className="min-w-[40px] min-h-[40px] px-2 rounded-lg flex items-center justify-center gap-1.5 text-[#202020] hover:bg-[#F6F6F4] hover:text-[#174D2C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#174D2C]"
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.8} />
            {user && (
              <span className="hidden xl:inline text-xs font-medium text-[#174D2C] max-w-[84px] truncate">
                {user.name.split(' ')[0]}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Interactive Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#EAEAEA] bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center gap-3 bg-[#F6F6F4] rounded-lg px-4 py-2.5 border border-[#EAEAEA] focus-within:border-[#174D2C]">
              <Search className="w-4 h-4 text-[#202020]/60 shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, solid oak chairs, dining tables, alabaster lighting..."
                className="w-full bg-transparent text-sm text-[#202020] placeholder:text-[#202020]/50 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-medium text-[#202020]/60 hover:text-[#202020] cursor-pointer whitespace-nowrap"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#202020]/60 hover:text-[#202020] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Instant Search Results */}
            <div className="mt-4">
              <p className="text-xs font-medium text-[#202020]/55 mb-3">
                {searchQuery.trim()
                  ? `${filteredProducts.length} matching ${
                      filteredProducts.length === 1 ? 'piece' : 'pieces'
                    }`
                  : 'Popular architectural pieces'}
              </p>
              {filteredProducts.length === 0 ? (
                <div className="py-6 text-center text-sm text-[#202020]/65">
                  No pieces matched “{searchQuery}”. Try searching for oak, velvet, dining, or lamp.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {filteredProducts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        onSelectProduct(item);
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-lg border border-[#EAEAEA] hover:border-[#174D2C] bg-white text-left transition-colors cursor-pointer"
                    >
                      <div className="w-16 h-12 rounded bg-[#F6F6F4] overflow-hidden shrink-0">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#174D2C]">
                            <Armchair className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-[#202020]/55 truncate">{item.categoryLabel}</p>
                        <p className="text-sm font-semibold text-[#202020] truncate">{item.name}</p>
                        <p className="text-xs font-medium text-[#174D2C] tabular-nums">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EAEAEA] bg-white px-4 py-4 space-y-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#F6F6F4] text-[#174D2C] font-semibold'
                    : 'text-[#202020] hover:bg-[#F6F6F4]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#EAEAEA] flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs text-[#202020]/75 px-3">
              <a href="tel:+123456789" className="flex items-center gap-2 font-medium text-[#174D2C]">
                <Phone className="w-3.5 h-3.5" />
                <span>+123-456-789</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount('register');
                }}
                className="font-semibold text-[#174D2C] underline underline-offset-4 cursor-pointer"
              >
                Get 25% OFF First Order
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
