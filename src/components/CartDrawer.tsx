import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Phone, Plus, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO, CartItem } from '../data/products';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
}

type PaymentMode = 'Cash on Delivery' | 'Online Payment (UPI / GPay / PhonePe)';

interface ConfirmedOrder {
  orderRef: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMode: PaymentMode;
  items: CartItem[];
  total: number;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('Cash on Delivery');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const buildWhatsAppLink = (order: ConfirmedOrder) => {
    const lines = [
      `Hello B & B Enterprises, I would like to place an order (${order.orderRef}):`,
      '',
      ...order.items.map(
        (i) => `- ${i.productName} (${i.variantLabel}) x ${i.quantity} = ₹${i.unitPrice * i.quantity}`
      ),
      '',
      `Total Amount: ₹${order.total} (Free Delivery in Pudukkottai)`,
      `Payment Method: ${order.paymentMode}`,
      `Customer Name: ${order.customerName}`,
      `Mobile: ${order.phone}`,
      `Address: ${order.address}`,
    ];
    return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (items.length === 0) return;

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = deliveryAddress.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress) {
      setFormError('Please enter your name, mobile number, and Pudukkottai delivery address.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const orderRef = `BB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderRef,
      customerName: trimmedName,
      phone: trimmedPhone,
      address: trimmedAddress,
      paymentMode,
      items: [...items],
      total: subtotal,
    });
    onClearCart();
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryAddress('');
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag and Checkout"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {confirmedOrder ? 'Order Confirmation' : `Order Bag (${totalCount})`}
            </h2>
            <p className="text-xs text-slate-500">{BUSINESS_INFO.deliveryArea}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close order bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedOrder ? (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-teal-900">
                    Order {confirmedOrder.orderRef} Ready — Free Pudukkottai Delivery
                  </p>
                  <p className="mt-1 text-xs text-teal-800 leading-relaxed">
                    Tap &ldquo;Send Order on WhatsApp&rdquo; below to dispatch your order slip directly to{' '}
                    {BUSINESS_INFO.name} ({BUSINESS_INFO.phone}), or call us directly.
                  </p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Order Summary
                </p>
                <ul className="space-y-2 text-sm">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-center justify-between gap-2 text-slate-800"
                    >
                      <span>
                        {item.productName} ({item.variantLabel}) × {item.quantity}
                      </span>
                      <span className="font-semibold tabular-nums">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-slate-200 pt-2.5 flex items-center justify-between text-sm font-bold text-slate-900">
                  <span>Total Payable ({confirmedOrder.paymentMode})</span>
                  <span className="tabular-nums text-lg">₹{confirmedOrder.total}</span>
                </div>
                <div className="border-t border-slate-200 pt-2.5 text-xs text-slate-600 space-y-1">
                  <p>
                    <strong className="text-slate-800">Customer:</strong> {confirmedOrder.customerName} (
                    {confirmedOrder.phone})
                  </p>
                  <p>
                    <strong className="text-slate-800">Delivery Address:</strong>{' '}
                    {confirmedOrder.address}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppLink(confirmedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Order on WhatsApp ({BUSINESS_INFO.phone})</span>
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phone} to Confirm</span>
                </a>
                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="w-full py-2 text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
                >
                  Continue Browsing Products
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-base font-semibold text-slate-900">Your order bag is empty</p>
              <p className="text-sm text-slate-600 max-w-xs mx-auto">
                Add 1 Litre or 5 Litre washing liquids, floor cleaners, fabric conditioners, or phenol to
                begin.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            <>
              {/* Itemized Cart List */}
              <ul className="divide-y divide-slate-200">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantId}`}
                    className="py-3.5 first:pt-0 flex items-center gap-3.5"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <ProductImage
                        src={item.image}
                        alt={item.productName}
                        fallbackTitle={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {item.productName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.variantLabel} · ₹{item.unitPrice} each
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-slate-200 rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                            className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                            className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-bold text-slate-900 tabular-nums">
                            ₹{item.unitPrice * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.variantId)}
                            className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            aria-label={`Remove ${item.productName}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals Summary */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Items Subtotal</span>
                  <span className="tabular-nums font-medium text-slate-900">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Home Delivery (Pudukkottai)</span>
                  <span className="font-semibold text-teal-700">Free</span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between text-base font-bold text-slate-900">
                  <span>Total Payable</span>
                  <span className="tabular-nums">₹{subtotal}</span>
                </div>
              </div>

              {/* Delivery & Payment Form */}
              <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Payment Method
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {(
                      [
                        'Cash on Delivery',
                        'Online Payment (UPI / GPay / PhonePe)',
                      ] as PaymentMode[]
                    ).map((mode) => (
                      <label
                        key={mode}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                          paymentMode === mode
                            ? 'border-teal-700 bg-teal-50 text-teal-950 font-medium'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMode"
                          value={mode}
                          checked={paymentMode === mode}
                          onChange={() => setPaymentMode(mode)}
                          className="accent-teal-700"
                        />
                        <span>{mode}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Delivery Details (Pudukkottai)
                  </p>
                  <div>
                    <label htmlFor="cust-name" className="block text-xs font-medium text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-phone" className="block text-xs font-medium text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-addr" className="block text-xs font-medium text-slate-700 mb-1">
                      Street / Area Address in Pudukkottai
                    </label>
                    <textarea
                      id="cust-addr"
                      required
                      rows={2}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Door no, street name, landmark (e.g., Perumanadu, Pudukkottai)"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
                >
                  Confirm Order — ₹{subtotal}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
