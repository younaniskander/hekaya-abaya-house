import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Menu, ShoppingBag, X } from "lucide-react";

import logo from "@/assets/hekaya-logo.png.asset.json";
import { useCartStore } from "@/lib/shopify-cart";

export function StorefrontHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <>
      <div className="announcement-bar">
        <span>شحن لجميع المحافظات</span><i aria-hidden="true" />
        <span>دفع عند الاستلام</span><i aria-hidden="true" />
        <span>حجز ٥٠٪</span>
      </div>
      <header className="store-header">
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <Link className="store-logo" to="/" aria-label="Hekaya — حكاية للعبايات الخليجية، الرئيسية">
          <img src={logo.url} alt="حكاية للعبايات الخليجية" width="327" height="445" />
        </Link>
        <nav className={`store-navigation ${menuOpen ? "is-open" : ""}`} aria-label="القائمة الرئيسية">
          <Link to="/" onClick={() => setMenuOpen(false)}>الرئيسية</Link>
          <Link to="/" hash="categories" onClick={() => setMenuOpen(false)}>اكتشفي التشكيلة</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>حكاية البراند</Link>
          <Link to="/size-guide" onClick={() => setMenuOpen(false)}>دليل المقاسات</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-shop-link" to="/" hash="products">
            تسوّقي الآن <ArrowLeft size={15} aria-hidden="true" />
          </Link>
          <button
            id="storefront-cart-trigger"
            className="cart-trigger"
            type="button"
            aria-label={`فتح الحقيبة، ${totalItems} قطعة`}
            onClick={() => useCartStore.getState().openDrawer()}
          >
            <ShoppingBag size={19} aria-hidden="true" />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </button>
        </div>
      </header>
    </>
  );
}