import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { CartItem, Product, ProductVariant } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  cartItems: CartItem[];
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onInspectProduct: (product: Product, activeVariant: ProductVariant) => void;
}

export function ProductCard({
  product,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onInspectProduct,
}: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(product.variants[0].id);
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const existingInCart = cartItems.find(
    (item) => item.productId === product.id && item.variantId === selectedVariant.id
  );

  const handleAdd = () => {
    onAddToCart(product, selectedVariant);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Uniform 4:3 Image Frame */}
      <button
        type="button"
        onClick={() => onInspectProduct(product, selectedVariant)}
        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700"
        aria-label={`View details for ${product.name}`}
      >
        <ProductImage
          src={product.image}
          alt={`${product.name} — ${selectedVariant.label}`}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">
            {product.categoryLabel}
            {selectedVariant.note ? ` · ${selectedVariant.note}` : ''}
          </p>
          <button
            type="button"
            onClick={() => onInspectProduct(product, selectedVariant)}
            className="text-left focus-visible:outline-none focus-visible:underline cursor-pointer"
          >
            <h3 className="text-lg font-semibold text-slate-900 leading-snug group-hover:text-teal-700 transition-colors">
              {product.name}
            </h3>
          </button>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Variant Selector */}
        <div className="mt-auto pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Select Pack / Option</span>
            <span className="tabular-nums font-medium text-slate-700">{selectedVariant.volume}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    isSelected
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {variant.swatchHex && (
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                      style={{ backgroundColor: variant.swatchHex }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{variant.label}</span>
                  <span className="tabular-nums text-slate-500">₹{variant.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Baseline & Add / Stepper Action */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <div>
            <span className="text-2xl font-bold text-slate-900 tabular-nums">
              ₹{selectedVariant.price}
            </span>
            <span className="ml-1.5 text-xs text-slate-500">/ {selectedVariant.label}</span>
          </div>

          {existingInCart ? (
            <div className="inline-flex items-center border border-teal-700 rounded-lg overflow-hidden bg-teal-50 shrink-0">
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, selectedVariant.id, -1)}
                className="w-9 h-10 flex items-center justify-center text-teal-800 hover:bg-teal-100 transition-colors cursor-pointer"
                aria-label={`Decrease quantity of ${product.name} ${selectedVariant.label}`}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold text-teal-900 tabular-nums">
                {existingInCart.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, selectedVariant.id, 1)}
                className="w-9 h-10 flex items-center justify-center text-teal-800 hover:bg-teal-100 transition-colors cursor-pointer"
                aria-label={`Increase quantity of ${product.name} ${selectedVariant.label}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-teal-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <span>Add to Bag</span>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
