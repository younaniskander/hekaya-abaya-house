import { useEffect } from "react";

import { useCartStore } from "@/lib/shopify-cart";

export function useCartSync() {
  useEffect(() => {
    void Promise.resolve(useCartStore.persist.rehydrate()).then(() => useCartStore.getState().syncCart());

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") void useCartStore.getState().syncCart();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);
}