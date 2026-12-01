import { useEffect, useState, type FormEvent } from 'react';
import { Check, LogOut, Package, User, X } from 'lucide-react';
import type { OrderRecord, UserProfile } from '../types/store';

interface AccountModalProps {
  open: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  user: UserProfile | null;
  onLogin: (profile: UserProfile) => void;
  onLogout: () => void;
  orders: OrderRecord[];
  brandName: string;
  onChangeBrandName: (name: string) => void;
}

export function AccountModal({
  open,
  initialMode,
  onClose,
  user,
  onLogin,
  onLogout,
  orders,
  brandName,
  onChangeBrandName,
}: AccountModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [brandDraft, setBrandDraft] = useState(brandName);
  const [brandSaved, setBrandSaved] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setBrandDraft(brandName);
    setBrandSaved(false);
  }, [initialMode, open, brandName]);

  if (!open) return null;

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    const displayName =
      mode === 'register' && name.trim()
        ? name.trim()
        : email.split('@')[0].replace(/[._-]/g, ' ');

    onLogin({
      name: displayName,
      email: email.trim(),
      signedUpAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      welcomeOfferClaimed: true,
    });
    setPassword('');
  };

  const handleSaveBrand = (e: FormEvent) => {
    e.preventDefault();
    if (!brandDraft.trim()) return;
    onChangeBrandName(brandDraft.trim());
    setBrandSaved(true);
    window.setTimeout(() => setBrandSaved(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Member account"
    >
      <div
        className="bg-white rounded-2xl border border-[#EAEAEA] max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#EAEAEA]">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#174D2C] text-white flex items-center justify-center">
              <User className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#202020]">
                {user ? `Welcome, ${user.name}` : 'Studio Member Account'}
              </h2>
              <p className="text-xs text-[#202020]/60">
                {user ? user.email : 'Sign up to unlock 25% off your first order'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="p-1.5 rounded-lg text-[#202020]/60 hover:text-[#202020] hover:bg-[#F6F6F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!user ? (
          <div className="mt-5">
            {/* Segmented Mode Switch */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#F6F6F4] rounded-lg border border-[#EAEAEA] mb-5">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                  mode === 'login'
                    ? 'bg-white text-[#174D2C] shadow-xs'
                    : 'text-[#202020]/70'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                  mode === 'register'
                    ? 'bg-white text-[#174D2C] shadow-xs'
                    : 'text-[#202020]/70'
                }`}
              >
                Create Account (25% Off)
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-[#202020] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Soren Lindqvist"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#202020] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202020] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
                />
              </div>

              {mode === 'register' && (
                <div className="p-3.5 rounded-lg bg-[#123B24] text-white text-xs">
                  Registering automatically applies{' '}
                  <span className="font-semibold text-[#F7C843]">WELCOME25 (25% OFF)</span> to
                  your shopping cart.
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#174D2C] hover:bg-[#123B24] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {mode === 'register' ? 'Create Account & Apply 25% Off' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-5 space-y-6">
            <div className="p-4 rounded-xl bg-[#123B24] text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#F7C843] font-semibold">Member Benefit Active</p>
                <p className="text-sm font-medium mt-0.5">
                  Code WELCOME25 (25% off first order) unlocked
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white cursor-pointer shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Order History */}
            <div>
              <h3 className="font-display text-sm font-semibold text-[#202020] mb-3 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#174D2C]" />
                <span>Order History ({orders.length})</span>
              </h3>
              {orders.length === 0 ? (
                <p className="text-xs text-[#202020]/60 py-3 px-4 rounded-lg bg-[#F6F6F4] border border-[#EAEAEA]">
                  No completed orders yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-3.5 rounded-lg bg-[#F6F6F4] border border-[#EAEAEA] text-xs"
                    >
                      <div className="flex justify-between font-semibold text-[#202020]">
                        <span>Order #{order.id}</span>
                        <span className="tabular-nums">${order.total.toLocaleString()}</span>
                      </div>
                      <p className="text-[#174D2C] mt-1">{order.status}</p>
                      <p className="text-[#202020]/60 mt-0.5">
                        {order.date} · {order.items.length} line item(s)
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Editable Store Brand Name Control */}
        <form
          onSubmit={handleSaveBrand}
          className="mt-6 pt-5 border-t border-[#EAEAEA] space-y-2"
        >
          <label
            htmlFor="brand-name-input"
            className="block text-xs font-semibold text-[#202020]"
          >
            Storefront Brand Name
          </label>
          <div className="flex gap-2">
            <input
              id="brand-name-input"
              type="text"
              value={brandDraft}
              onChange={(e) => setBrandDraft(e.target.value)}
              maxLength={24}
              className="flex-1 px-3 py-2 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-xs font-semibold tracking-wide text-[#202020] focus:outline-none focus:border-[#174D2C]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg border border-[#EAEAEA] hover:border-[#174D2C] text-xs font-semibold text-[#202020] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {brandSaved ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#174D2C]" />
                  <span>Saved</span>
                </>
              ) : (
                <span>Update</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
