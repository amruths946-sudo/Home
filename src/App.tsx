import { useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { ArticleModal } from './components/ArticleModal';
import { CartDrawer } from './components/CartDrawer';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { JournalAndContactSection } from './components/JournalAndContactSection';
import { ProductModal } from './components/ProductModal';
import { ShopSection } from './components/ShopSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import { JOURNAL_ARTICLES, PRODUCTS } from './data/catalog';
import type {
  CartItem,
  CategoryId,
  JournalArticle,
  OrderRecord,
  Product,
  UserProfile,
} from './types/store';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [brandName, setBrandName] = useState<string>(() =>
    readStored('fyh_brand_name', 'Fix Your Home')
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStored('furniture_cart', [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStored('furniture_wishlist', [])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    readStored('furniture_user', null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStored('furniture_orders', [])
  );
  const [promoApplied, setPromoApplied] = useState<boolean>(() =>
    readStored('furniture_promo_welcome25', false)
  );

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [activeSection, setActiveSection] = useState<string>('home');

  // Interactive modals & drawers
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountInitialMode, setAccountInitialMode] = useState<'login' | 'register'>('login');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem('fyh_brand_name', JSON.stringify(brandName));
  }, [brandName]);

  useEffect(() => {
    window.localStorage.setItem('furniture_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem('furniture_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    window.localStorage.setItem('furniture_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    window.localStorage.setItem('furniture_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    window.localStorage.setItem('furniture_promo_welcome25', JSON.stringify(promoApplied));
  }, [promoApplied]);

  // Active nav section observer
  useEffect(() => {
    const ids = ['home', 'categories', 'shop', 'about', 'blog', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleNavigate = (sectionId: string, category?: CategoryId) => {
    if (category) {
      setSelectedCategory(category);
    }
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (productId: string, finishId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.finishId === finishId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.finishId === finishId
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId, finishId, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, finishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.finishId === finishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, finishId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.finishId === finishId))
    );
  };

  const handleToggleWishlist = (productId: string) => {
    const exists = wishlistIds.includes(productId);
    setWishlistIds((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
  };

  const handleMoveWishlistToCart = (product: Product) => {
    const defaultFinish = product.finishes[0]?.id ?? 'default';
    handleAddToCart(product.id, defaultFinish, 1);
    setWishlistOpen(false);
    setCartOpen(true);
  };

  const handleApplyPromoCode = (code: string) => {
    if (code.toUpperCase() === 'WELCOME25') {
      setPromoApplied(true);
      return true;
    }
    return false;
  };

  const handleOpenAccount = (initialMode: 'login' | 'register' = 'login') => {
    setAccountInitialMode(initialMode);
    setAccountOpen(true);
  };

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
    if (profile.welcomeOfferClaimed) {
      setPromoApplied(true);
    }
    showToast(`Welcome, ${profile.name} · 25% off code WELCOME25 activated`);
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setPromoApplied(false);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202020]">
      <Header
        brandName={brandName}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={totalCartItems}
        wishlistCount={wishlistIds.length}
        user={user}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={handleOpenAccount}
        products={PRODUCTS}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onShowSocialToast={(network) =>
          showToast(`Following ${brandName} on ${network} (@fixyourhome.studio)`)
        }
      />

      <main className="flex-1">
        <HeroSection
          onShopNow={() => handleNavigate('shop')}
          onExploreCategories={() => handleNavigate('categories')}
          featuredProduct={PRODUCTS[0]}
          onQuickViewProduct={(p) => setSelectedProduct(p)}
        />

        <ShopSection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={(productId, finishId) => handleAddToCart(productId, finishId, 1)}
          onOpenProductModal={(p) => setSelectedProduct(p)}
        />

        <CraftsmanshipSection onOpenContact={() => handleNavigate('contact')} />

        <JournalAndContactSection
          articles={JOURNAL_ARTICLES}
          onSelectArticle={(article) => setSelectedArticle(article)}
          onClaimWelcomeOffer={() => handleOpenAccount('register')}
        />
      </main>

      <Footer
        brandName={brandName}
        onNavigate={handleNavigate}
        onShowSocialToast={(network) =>
          showToast(`Following ${brandName} on ${network} (@fixyourhome.studio)`)
        }
      />

      {/* Interactive Modals & Slide-Over Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        products={PRODUCTS}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        promoApplied={promoApplied}
        onApplyPromoCode={handleApplyPromoCode}
        user={user}
        onCompleteOrder={handleCompleteOrder}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        products={PRODUCTS}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
      />

      <AccountModal
        open={accountOpen}
        initialMode={accountInitialMode}
        onClose={() => setAccountOpen(false)}
        user={user}
        onLogin={handleLogin}
        onLogout={() => {
          setUser(null);
          showToast('Signed out of member account');
        }}
        orders={orders}
        brandName={brandName}
        onChangeBrandName={(nextName) => {
          setBrandName(nextName);
          showToast(`Store brand updated to ${nextName}`);
        }}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* Subtle Transient Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-[#123B24] text-white text-xs font-medium shadow-xl border border-white/15"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
