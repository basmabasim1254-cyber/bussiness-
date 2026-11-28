import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductImage } from './components/ProductImage';
import {
  BUSINESS_INFO,
  CATEGORIES,
  CartItem,
  CategoryId,
  PRODUCTS,
  Product,
  ProductVariant,
} from './data/products';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<{
    product: Product;
    variant: ProductVariant;
  } | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          categoryLabel: product.categoryLabel,
          variantId: variant.id,
          variantLabel: variant.label,
          volume: variant.volume,
          unitPrice: variant.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const bulkWhatsAppUrl = `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
    'Hello B & B Enterprises, I would like to inquire about wholesale / bulk quantity pricing.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar totalItems={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs sm:text-sm font-medium text-teal-800 tracking-wide">
                {BUSINESS_INFO.addressLine} · {BUSINESS_INFO.deliveryArea}
              </p>

              <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] [text-wrap:balance]">
                Pure Cleaning Liquids for Every Home &amp; Business.
              </h1>

              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                Concentrated liquid detergents, fragrant floor cleaners, fabric conditioners,
                dishwash gels, toilet cleaner, and disinfectant phenol in 1 Litre and 5 Litre packs.
                Delivered free to your doorstep across Pudukkottai.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                >
                  <span>Browse Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <ProductImage
                  src={BUSINESS_INFO.heroImage}
                  alt="B & B Enterprises 1 Litre and 5 Litre washing liquids and floor cleaners"
                  fallbackTitle="B & B Enterprises Cleaning Collection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Storefront Highlights Strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="p-5 flex items-start gap-3.5">
              <Truck className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Free Home Delivery</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Zero delivery charge anywhere inside Pudukkottai
                </p>
              </div>
            </div>

            <div className="p-5 flex items-start gap-3.5">
              <Package className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-900">1 Litre &amp; 5 Litre Packs</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Save ₹100 on 5L Detergent &amp; Dishwash cans
                </p>
              </div>
            </div>

            <div className="p-5 flex items-start gap-3.5">
              <Banknote className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-900">COD &amp; Online Payment</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Pay Cash on Delivery or via UPI / GPay / PhonePe
                </p>
              </div>
            </div>

            <div className="p-5 flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Perumanadu Store</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Direct supply from Perumanadu, Pudukkottai
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Product Catalog */}
        <section
          id="products"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-slate-200"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Complete Product Range
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Washing Liquids &amp; Surface Cleaners
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Choose your preferred fragrance, colour, or pack size and add directly to your order
                bag.
              </p>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
              role="tablist"
              aria-label="Product categories"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                onInspectProduct={(prod, variant) =>
                  setInspectedProduct({ product: prod, variant })
                }
              />
            ))}
          </div>
        </section>

        {/* Section 3: Wholesale & How to Order Step-by-Step */}
        <section
          id="wholesale"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-slate-200"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Large Quantities & Bulk Orders */}
            <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Bulk &amp; Wholesale Supply
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
                  Ordering Large Quantities for Your Business or Event?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  We supply 5 Litre cans and bulk drums of Liquid Detergent, Dishwash, Floor
                  Cleaners, Toilet Cleaner, and Phenol to hotels, marriage halls, schools, hostels,
                  and retail shops across Pudukkottai.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 space-y-4">
                <div>
                  <p className="text-xs text-slate-400">Direct Wholesale Desk</p>
                  <p className="text-2xl font-bold tracking-tight tabular-nums text-white mt-0.5">
                    {BUSINESS_INFO.phone}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phone}</span>
                  </a>

                  <a
                    href={bulkWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Bulk Inquiry</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: 3-Step Ordering & Delivery Guide */}
            <div
              id="delivery"
              className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Simple Ordering Process
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  How to Order in 3 Easy Steps
                </h2>

                <div className="mt-6 space-y-6">
                  <div className="pb-5 border-b border-slate-100">
                    <h3 className="text-base font-semibold text-slate-900">
                      01. Select Your Liquids &amp; Sizes
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Pick 1 Litre bottles or 5 Litre cans above — including Jasmine, Lemon, or Rose
                      floor cleaners, Pink or Blue fabric conditioner, and Yellow or Pink phenol.
                    </p>
                  </div>

                  <div className="pb-5 border-b border-slate-100">
                    <h3 className="text-base font-semibold text-slate-900">
                      02. Enter Your Pudukkottai Address
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Open your Order Bag, fill in your name, mobile number, and street address.
                      Home delivery is completely free anywhere inside Pudukkottai.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      03. Pay by Cash on Delivery or Online
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Choose Cash on Delivery or Online Payment (UPI / GPay / PhonePe) and send your
                      confirmed order slip directly to {BUSINESS_INFO.phone}.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Footer */}
      <footer id="contact" className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-lg font-bold text-slate-900">{BUSINESS_INFO.name}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Address: {BUSINESS_INFO.fullAddress}
              </p>
              <p className="mt-1 text-sm text-teal-800 font-medium">{BUSINESS_INFO.deliveryArea}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Order &amp; Bulk Contact
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-slate-900 hover:text-teal-700 tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <p className="mt-1.5 text-sm text-slate-600">{BUSINESS_INFO.paymentMethods}</p>
              <p className="mt-1 text-xs text-slate-500">
                For large quantities and wholesale rates, please call {BUSINESS_INFO.phone}.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick Links
              </p>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#products" className="hover:text-teal-700 transition-colors">
                    All Washing Liquids
                  </a>
                </li>
                <li>
                  <a href="#wholesale" className="hover:text-teal-700 transition-colors">
                    Wholesale &amp; Bulk Orders
                  </a>
                </li>
                <li>
                  <a href="#delivery" className="hover:text-teal-700 transition-colors">
                    How to Order
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    Open Order Bag ({totalItems})
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name} · Perumanadu, Pudukkottai
            </p>
            <p>Cash on Delivery · Online Payment · Free Delivery inside Pudukkottai</p>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Floating Bag Bar (only shown when items > 0, <= 56px height) */}
      {totalItems > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-white/95 backdrop-blur-md border-t border-slate-200">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-11 px-4 flex items-center justify-between text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">{totalItems} items in bag</span>
            </span>
            <span className="tabular-nums">View Bag · ₹{totalAmount}</span>
          </button>
        </div>
      )}

      {/* Slide-over Order Bag & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Product Inspection Modal */}
      <ProductDetailModal
        key={inspectedProduct ? `${inspectedProduct.product.id}-${inspectedProduct.variant.id}` : 'closed'}
        product={inspectedProduct?.product ?? null}
        initialVariant={inspectedProduct?.variant ?? null}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
