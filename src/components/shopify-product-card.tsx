import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProductPurchaseForm } from "@/components/product-purchase-form";
import { formatShopifyPrice, type ShopifyProduct } from "@/lib/shopify";

export function ShopifyProductCard({ product }: { product: ShopifyProduct }) {
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const image = product.images.edges[0]?.node;
  const startingPrice = product.priceRange.minVariantPrice;

  return (
    <article className="shopify-product-card">
      <Link
        className="shopify-product-link"
        to="/product/$handle"
        params={{ handle: product.handle }}
        aria-label={`عرض ${product.title}`}
      >
        <div className="shopify-product-image">
          {image ? (
            <img src={image.url} alt={image.altText ?? product.title} width="900" height="1200" loading="lazy" />
          ) : (
            <div className="shopify-image-empty" aria-hidden="true">H</div>
          )}
        </div>
        <div className="shopify-product-copy">
          <h3>{product.title}</h3>
          <p>{formatShopifyPrice(startingPrice)}</p>
        </div>
      </Link>
      <Dialog open={quickAddOpen} onOpenChange={setQuickAddOpen}>
        <DialogTrigger asChild>
          <button className="product-card-add" type="button">
            اختاري التفاصيل <ShoppingBag size={16} aria-hidden="true" />
          </button>
        </DialogTrigger>
        <DialogContent className="product-quick-dialog" dir="rtl">
          <DialogTitle>اختاري تفاصيل {product.title}</DialogTitle>
          <DialogDescription>اختاري المقاس وسجّلي الطول والوزن قبل الإضافة للحقيبة.</DialogDescription>
          <ProductPurchaseForm product={product} compact onAdded={() => setQuickAddOpen(false)} />
        </DialogContent>
      </Dialog>
    </article>
  );
}