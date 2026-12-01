import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, OrderRecord, Product, UserProfile } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  products: Product[];
  onUpdateQuantity: (productId: string, finishId: string, delta: number) => void;
  onRemoveItem: (productId: string, finishId: string) => void;
  onClearCart: () => void;
  promoApplied: boolean;
  onApplyPromoCode: (code: string) => boolean;
  user: UserProfile | null;
  onCompleteOrder: (order: OrderRecord) => void;
}

const FREE_DELIVERY_THRESHOLD = 1500;
const DELIVERY_FEE = 145;

export function CartDrawer({
  open,
  onClose,
  items,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  promoApplied,
  onApplyPromoCode,
  user,
  onCompleteOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  // Checkout fields
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const finish =
        product.finishes.find((f) => f.id === item.finishId) ?? product.finishes[0];
      const unitPrice = product.price + (finish?.priceDelta ?? 0);
      return {
        ...item,
        product,
        finish,
        unitPrice,
        lineTotal: unitPrice * item.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.25) : 0;
  const discountedSubtotal = subtotal - discount;
  const shipping =
    detailedItems.length === 0 || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE;
  const total = discountedSubtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - discountedSubtotal
  );

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromoCode(promoInput.trim());
    if (ok) {
      setPromoMessage('25% discount (WELCOME25) applied.');
    } else {
      setPromoMessage('Try code WELCOME25 for 25% off your first order.');
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) return;

    const order: OrderRecord = {
      id: `FRN-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: detailedItems.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        finishName: i.finish.name,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
      subtotal,
      discount,
      shipping,
      total,
      paymentMethod,
      customerName: fullName.trim(),
      shippingAddress: `${address.trim()}, ${postalCode.trim()}`,
      status: 'Confirmed — Preparing Shipment',
    };

    onCompleteOrder(order);
    onClearCart();
    setLastOrder(order);
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setLastOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      onClick={handleCloseDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#EAEAEA]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EAEAEA] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="p-1.5 -ml-1.5 rounded-lg text-[#202020]/70 hover:text-[#202020] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-[#202020]">
              {step === 'cart'
                ? `Shopping Cart (${detailedItems.reduce((a, b) => a + b.quantity, 0)})`
                : step === 'checkout'
                ? 'White-Glove Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close shopping cart"
            className="p-1.5 rounded-lg text-[#202020]/60 hover:text-[#202020] hover:bg-[#F6F6F4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' && lastOrder ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-6 rounded-xl bg-[#F6F6F4] border border-[#EAEAEA] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#174D2C] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-[#174D2C]">
                Order #{lastOrder.id} Confirmed
              </p>
              <h3 className="font-display text-xl font-semibold text-[#202020]">
                Preparing Shipment
              </h3>
              <p className="text-xs text-[#202020]/70">
                Confirmation for {lastOrder.customerName} ·{' '}
                {lastOrder.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : 'Card Payment Authorized'}
              </p>
            </div>

            <div className="space-y-3 text-xs border-t border-[#EAEAEA] pt-5">
              <p className="font-semibold text-[#202020]">Order Summary</p>
              {lastOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.finishName}`}
                  className="flex justify-between gap-4 text-[#202020]/80"
                >
                  <span>
                    {item.quantity}× {item.name} ({item.finishName})
                  </span>
                  <span className="font-medium tabular-nums">
                    ${(item.unitPrice * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
              <div className="pt-3 border-t border-[#EAEAEA] flex justify-between text-sm font-semibold text-[#202020]">
                <span>Total</span>
                <span className="tabular-nums">${lastOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full py-3 rounded-lg bg-[#174D2C] hover:bg-[#123B24] text-white font-semibold text-sm cursor-pointer"
            >
              Continue Browsing
            </button>
          </div>
        ) : detailedItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F6F6F4] flex items-center justify-center text-[#174D2C] mb-4">
              <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
            </div>
            <p className="font-display text-base font-semibold text-[#202020]">
              Your shopping cart is empty
            </p>
            <p className="text-xs text-[#202020]/65 mt-1.5 max-w-xs">
              Explore solid oak chairs, velvet sofas, and alabaster lighting to begin your space.
            </p>
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#174D2C] text-white text-xs font-semibold cursor-pointer"
            >
              Browse Collection
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            {/* Free Shipping Progress */}
            <div className="px-6 py-3 bg-[#F6F6F4] border-b border-[#EAEAEA]">
              <p className="text-xs text-[#202020]/80 mb-2">
                {remainingForFreeShipping === 0
                  ? 'Complimentary white-glove delivery unlocked.'
                  : `Add $${remainingForFreeShipping.toLocaleString()} more for complimentary white-glove delivery.`}
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#EAEAEA] overflow-hidden">
                <div
                  className="h-full bg-[#174D2C] transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      (discountedSubtotal / FREE_DELIVERY_THRESHOLD) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {detailedItems.map((item) => (
                <div
                  key={`${item.productId}-${item.finishId}`}
                  className="flex gap-4 pb-5 border-b border-[#EAEAEA] last:border-b-0"
                >
                  <div className="w-24 h-20 rounded-lg bg-[#F6F6F4] overflow-hidden shrink-0">
                    <ProductVisual product={item.product} selectedFinishId={item.finishId} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-[#202020] leading-snug">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.finishId)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#202020]/45 hover:text-[#202020] cursor-pointer p-0.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#202020]/60 mt-0.5">{item.finish.name}</p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#EAEAEA] rounded-md bg-[#F6F6F4]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.finishId, -1)
                          }
                          aria-label="Decrease item quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#202020] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.finishId, 1)
                          }
                          aria-label="Increase item quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#202020] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#202020] tabular-nums">
                        ${item.lineTotal.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Input */}
              <form onSubmit={handlePromoSubmit} className="pt-2">
                <label
                  htmlFor="promo-code"
                  className="block text-xs font-semibold text-[#202020] mb-1.5"
                >
                  Promo Code (First order: WELCOME25)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="WELCOME25"
                    className="flex-1 px-3 py-2 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-xs uppercase text-[#202020] focus:outline-none focus:border-[#174D2C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#202020] text-white text-xs font-semibold hover:bg-[#174D2C] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {(promoMessage || promoApplied) && (
                  <p className="text-xs text-[#174D2C] font-medium mt-1.5">
                    {promoApplied ? 'WELCOME25 active · 25% off applied.' : promoMessage}
                  </p>
                )}
              </form>
            </div>

            {/* Footer Totals */}
            <div className="p-6 border-t border-[#EAEAEA] bg-white space-y-3">
              <div className="space-y-1.5 text-xs text-[#202020]/75">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#202020]">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#174D2C] font-medium">
                    <span>Welcome Discount (25%)</span>
                    <span className="tabular-nums">-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>White-Glove Delivery</span>
                  <span className="tabular-nums">
                    {shipping === 0 ? 'Complimentary' : `$${shipping}`}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAEAEA] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#202020]">Estimated Total</span>
                <span className="font-display text-lg font-bold text-[#174D2C] tabular-nums">
                  ${total.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!fullName && user?.name) setFullName(user.name);
                  setStep('checkout');
                }}
                className="w-full py-3.5 rounded-lg bg-[#174D2C] hover:bg-[#123B24] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        ) : (
          /* Checkout Form */
          <form onSubmit={handlePlaceOrder} className="flex-1 overflow-y-auto p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1">
                Phone Number (for delivery scheduling)
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555-019-2834"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1">
                Delivery Street Address
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="420 Mercer Street, Apt 4B"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1">
                Postal Code
              </label>
              <input
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="10013"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAEAEA] bg-[#F6F6F4] text-sm focus:outline-none focus:border-[#174D2C]"
              />
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-[#202020] mb-2">Payment Option</p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#174D2C] bg-[#174D2C]/5 text-[#174D2C]'
                      : 'border-[#EAEAEA] text-[#202020]'
                  }`}
                >
                  Credit / Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-[#174D2C] bg-[#174D2C]/5 text-[#174D2C]'
                      : 'border-[#EAEAEA] text-[#202020]'
                  }`}
                >
                  Cash on Delivery
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F6F6F4] border border-[#EAEAEA] space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span>Total Due</span>
                <span className="font-display text-base font-bold text-[#174D2C] tabular-nums">
                  ${total.toLocaleString()}
                </span>
              </div>
              <p className="text-[#202020]/65">
                Includes {shipping === 0 ? 'free' : `$${shipping}`} white-glove room placement.
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#174D2C] hover:bg-[#123B24] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Confirm Order · ${total.toLocaleString()}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
