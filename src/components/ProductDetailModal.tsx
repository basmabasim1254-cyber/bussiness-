import { useState } from 'react';
import { Check, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, Product, ProductVariant } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  initialVariant: ProductVariant | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export function ProductDetailModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    initialVariant?.id ?? product?.variants[0].id ?? ''
  );

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    initialVariant ??
    product.variants[0];

  const handleAddAndClose = () => {
    onAddToCart(product, selectedVariant);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center rounded-lg bg-white/90 text-slate-700 hover:text-slate-900 border border-slate-200 cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Visual */}
        <div className="bg-slate-100 aspect-[4/3] md:aspect-auto md:h-full">
          <ProductImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {product.categoryLabel} · {BUSINESS_INFO.name}
            </p>
            <h2 id="pdp-modal-title" className="mt-1 text-2xl font-bold text-slate-900">
              {product.name}
            </h2>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900 tabular-nums">
                ₹{selectedVariant.price}
              </span>
              <span className="text-sm text-slate-500">
                {selectedVariant.volume}
                {selectedVariant.note ? ` · ${selectedVariant.note}` : ''}
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">{product.fullDescription}</p>

            {/* Variant Choices */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Available Sizes & Options
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {variant.swatchHex && (
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-slate-300"
                          style={{ backgroundColor: variant.swatchHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{variant.label}</span>
                      <span className="tabular-nums">· ₹{variant.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
                  <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleAddAndClose}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              Add {selectedVariant.label} to Bag — ₹{selectedVariant.price}
            </button>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Need Large Quantities? Call {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
