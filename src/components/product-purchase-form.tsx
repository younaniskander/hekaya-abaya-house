import { useMemo, useState, type FormEvent } from "react";

import { formatShopifyPrice, type ShopifyProduct } from "@/lib/shopify";
import { validateProductMeasurements } from "@/lib/product-measurements";
import { useCartStore, type CartAttribute } from "@/lib/shopify-cart";

interface ProductPurchaseFormProps {
  product: ShopifyProduct;
  compact?: boolean;
  onAdded?: () => void;
}

export function ProductPurchaseForm({ product, compact = false, onAdded }: ProductPurchaseFormProps) {
  const variants = product.variants.edges.map(({ node }) => node);
  const firstVariant = variants[0];
  const visibleOptions = product.options.filter((option) => option.values.length > 1 && option.name.toLowerCase() !== "title");
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries((firstVariant?.selectedOptions ?? []).map(({ name, value }) => [name, value])),
  );
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);
  const isLoading = useCartStore((state) => state.isLoading);
  const cartError = useCartStore((state) => state.error);

  const selectedVariant = useMemo(
    () => variants.find((variant) => variant.selectedOptions.every((option) => selectedOptions[option.name] === option.value)) ?? null,
    [variants, selectedOptions],
  );

  function isOptionValueAvailable(optionName: string, value: string): boolean {
    return variants.some((variant) =>
      variant.availableForSale &&
      variant.selectedOptions.some((option) => option.name === optionName && option.value === value) &&
      variant.selectedOptions.every((option) => option.name === optionName || selectedOptions[option.name] === option.value),
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const measurements = validateProductMeasurements(height, weight);
    if (!measurements.success) {
      setValidationMessage("أدخلي الطول بين ١٢٠ و٢٢٠ سم والوزن بين ٣٠ و٢٥٠ كجم.");
      return;
    }
    if (!selectedVariant || !selectedVariant.availableForSale) {
      setValidationMessage("اختاري مقاسًا متاحًا قبل الإضافة.");
      return;
    }

    const firstImage = product.images.edges[0]?.node;
    const attributes: CartAttribute[] = [
      { key: "الطول (سم)", value: String(measurements.data.height) },
      { key: "الوزن (كجم)", value: String(measurements.data.weight) },
    ];
    const added = await addItem({
      productHandle: product.handle,
      productTitle: product.title,
      imageUrl: firstImage?.url ?? null,
      imageAlt: firstImage?.altText ?? product.title,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions,
      attributes,
    });
    if (added) {
      setValidationMessage(null);
      onAdded?.();
    }
  }

  return (
    <form className={`product-purchase-form${compact ? " is-compact" : ""}`} onSubmit={(event) => void handleSubmit(event)}>
      {visibleOptions.map((option) => (
        <fieldset className="product-option" key={option.name}>
          <legend>{option.name}</legend>
          <div className="product-option-values">
            {option.values.map((value) => {
              const isSelected = selectedOptions[option.name] === value;
              const isAvailable = isOptionValueAvailable(option.name, value);
              return (
                <button
                  className={`product-option-value${isSelected ? " is-selected" : ""}`}
                  type="button"
                  key={value}
                  disabled={!isAvailable}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedOptions((current) => ({ ...current, [option.name]: value }));
                    setValidationMessage(null);
                  }}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      {selectedVariant && <p className="product-form-price">{formatShopifyPrice(selectedVariant.price)}</p>}
      <div className="measurement-fields">
        <label>
          الطول (سم)
          <input
            type="number"
            min="120"
            max="220"
            step="1"
            inputMode="numeric"
            value={height}
            required
            aria-label="الطول بالسنتيمتر"
            onChange={(event) => setHeight(event.currentTarget.value)}
          />
        </label>
        <label>
          الوزن (كجم)
          <input
            type="number"
            min="30"
            max="250"
            step="1"
            inputMode="numeric"
            value={weight}
            required
            aria-label="الوزن بالكيلوجرام"
            onChange={(event) => setWeight(event.currentTarget.value)}
          />
        </label>
      </div>
      {(validationMessage || cartError) && <p className="product-form-error" role="alert">{validationMessage ?? cartError}</p>}
      <button
        className="button button-primary product-submit"
        type="submit"
        disabled={isLoading || !selectedVariant || !selectedVariant.availableForSale}
      >
        {isLoading ? "جارٍ الإضافة…" : selectedVariant?.availableForSale ? "أضيفي للحقيبة" : "غير متاح حاليًا"}
      </button>
    </form>
  );
}