import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCartStore } from "@/lib/shopify-cart";
import { formatShopifyPrice } from "@/lib/shopify";

export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const checkoutUrl = useCartStore((state) => state.checkoutUrl);
  const isOpen = useCartStore((state) => state.isDrawerOpen);
  const isLoading = useCartStore((state) => state.isLoading);
  const isSyncing = useCartStore((state) => state.isSyncing);
  const error = useCartStore((state) => state.error);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const syncCart = useCartStore((state) => state.syncCart);
  const closeDrawer = useCartStore((state) => state.closeDrawer);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + Number(item.price.amount) * item.quantity, 0);
  const currencyCode = items[0]?.price.currencyCode;

  useEffect(() => {
    if (isOpen) void syncCart();
  }, [isOpen, syncCart]);

  function handleCheckout() {
    if (!checkoutUrl || !items.length) return;
    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
    closeDrawer();
  }

  return (
    <>
      <button className="cart-trigger" type="button" aria-label={`فتح الحقيبة، ${totalItems} قطعة`} onClick={() => useCartStore.getState().openDrawer()}>
        <ShoppingBag size={19} aria-hidden="true" />
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
      </button>
      <Sheet open={isOpen} onOpenChange={(open) => open ? useCartStore.getState().openDrawer() : closeDrawer()}>
        <SheetContent side="right" className="cart-drawer" dir="rtl">
          <SheetHeader className="cart-drawer-heading">
            <SheetTitle>حقيبة حكاية</SheetTitle>
            <SheetDescription>{totalItems ? `${totalItems} قطعة في حقيبتك` : "الحقيبة فارغة حاليًا"}</SheetDescription>
          </SheetHeader>
          {items.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={34} aria-hidden="true" />
              <p>ابدئي باختيار عبايتكِ المفضلة.</p>
            </div>
          ) : (
            <>
              <div className="cart-lines">
                {items.map((item) => (
                  <article className="cart-line" key={item.lineId}>
                    {item.imageUrl ? <img src={item.imageUrl} alt={item.imageAlt} width="88" height="112" /> : <div className="cart-line-placeholder">H</div>}
                    <div className="cart-line-copy">
                      <h3>{item.productTitle}</h3>
                      <p>{item.selectedOptions.map(({ value }) => value).join(" · ") || item.variantTitle}</p>
                      <p>الطول {item.attributes[0]?.value} سم · الوزن {item.attributes[1]?.value} كجم</p>
                      <strong>{formatShopifyPrice(item.price)}</strong>
                      <div className="cart-quantity">
                        <button type="button" aria-label={`تقليل كمية ${item.productTitle}`} disabled={isLoading} onClick={() => void updateQuantity(item.lineId, item.quantity - 1)}><Minus size={14} /></button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label={`زيادة كمية ${item.productTitle}`} disabled={isLoading} onClick={() => void updateQuantity(item.lineId, item.quantity + 1)}><Plus size={14} /></button>
                        <button className="cart-remove" type="button" aria-label={`حذف ${item.productTitle}`} disabled={isLoading} onClick={() => void removeItem(item.lineId)}><Trash2 size={15} /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="cart-summary">
                {error && <p className="product-form-error" role="alert">{error}</p>}
                <div className="cart-total"><span>الإجمالي قبل الشحن</span><strong>{currencyCode ? formatShopifyPrice({ amount: String(total), currencyCode }) : "—"}</strong></div>
                <button className="button button-primary cart-checkout" type="button" disabled={!checkoutUrl || isLoading || isSyncing} onClick={handleCheckout}>
                  {isLoading || isSyncing ? "جارٍ التحديث…" : "إتمام الطلب بأمان"}
                </button>
                <small>سيظهر الشحن وخيارات الدفع المتاحة عند إتمام الطلب.</small>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}