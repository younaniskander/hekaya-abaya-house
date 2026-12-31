import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { storefrontApiRequest, type ShopifyMoney, type ShopifyOption } from "@/lib/shopify";

export interface CartAttribute {
  key: string;
  value: string;
}

export interface CartItem {
  lineId: string;
  productHandle: string;
  productTitle: string;
  imageUrl: string | null;
  imageAlt: string;
  variantId: string;
  variantTitle: string;
  price: ShopifyMoney;
  quantity: number;
  selectedOptions: ShopifyOption[];
  attributes: CartAttribute[];
}

interface CartLineNode {
  id: string;
  merchandise: { id: string };
  attributes: CartAttribute[];
}

interface ShopifyCart {
  id: string;
  checkoutUrl?: string;
  totalQuantity?: number;
  lines?: { edges: Array<{ node: CartLineNode }> };
}

interface MutationPayload {
  cart: ShopifyCart | null;
  userErrors: Array<{ field: string[] | null; message: string }>;
}

const CART_QUERY = `
  query GetCart($id: ID!) {
    cart(id: $id) { id totalQuantity }
  }
`;

const CART_CREATE_MUTATION = `
  mutation CreateCart($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id checkoutUrl
        lines(first: 100) {
          edges { node { id attributes { key value } merchandise { ... on ProductVariant { id } } } }
        }
      }
      userErrors { field message }
    }
  }
`;

const CART_LINES_ADD_MUTATION = `
  mutation AddCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id checkoutUrl
        lines(first: 100) {
          edges { node { id attributes { key value } merchandise { ... on ProductVariant { id } } } }
        }
      }
      userErrors { field message }
    }
  }
`;

const CART_LINES_UPDATE_MUTATION = `
  mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { id }
      userErrors { field message }
    }
  }
`;

const CART_LINES_REMOVE_MUTATION = `
  mutation RemoveCartLines($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { id }
      userErrors { field message }
    }
  }
`;

function formatCheckoutUrl(checkoutUrl: string): string {
  const url = new URL(checkoutUrl);
  url.searchParams.set("channel", "online_store");
  return url.toString();
}

function attributesMatch(left: CartAttribute[], right: CartAttribute[]): boolean {
  return left.length === right.length && left.every((item) => right.some((other) => other.key === item.key && other.value === item.value));
}

function matchingLineId(cart: ShopifyCart | null, item: Omit<CartItem, "lineId">): string | null {
  const lines = cart?.lines?.edges ?? [];
  return lines.find(({ node }) => node.merchandise.id === item.variantId && attributesMatch(node.attributes, item.attributes))?.node.id ?? null;
}

function hasExpiredCart(errors: MutationPayload["userErrors"]): boolean {
  return errors.some(({ message }) => /cart not found|does not exist/i.test(message));
}

async function createShopifyCart(item: Omit<CartItem, "lineId">): Promise<{ cartId: string; checkoutUrl: string; lineId: string } | null> {
  const result = await storefrontApiRequest<{ cartCreate: MutationPayload }>(CART_CREATE_MUTATION, {
    input: { lines: [{ merchandiseId: item.variantId, quantity: item.quantity, attributes: item.attributes }] },
  });
  const { cart, userErrors } = result.cartCreate;
  if (userErrors.length || !cart?.checkoutUrl) return null;
  const lineId = matchingLineId(cart, item);
  return lineId ? { cartId: cart.id, checkoutUrl: formatCheckoutUrl(cart.checkoutUrl), lineId } : null;
}

async function addLineToShopifyCart(cartId: string, item: Omit<CartItem, "lineId">): Promise<{ cart: ShopifyCart | null; lineId: string | null; userErrors: MutationPayload["userErrors"] }> {
  const result = await storefrontApiRequest<{ cartLinesAdd: MutationPayload }>(CART_LINES_ADD_MUTATION, {
    cartId,
    lines: [{ merchandiseId: item.variantId, quantity: item.quantity, attributes: item.attributes }],
  });
  const { cart, userErrors } = result.cartLinesAdd;
  return { cart, lineId: matchingLineId(cart, item), userErrors };
}

interface CartState {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  isSyncing: boolean;
  isDrawerOpen: boolean;
  error: string | null;
  addItem: (item: Omit<CartItem, "lineId">) => Promise<boolean>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  openDrawer: () => void;
  closeDrawer: () => void;
  clearCart: () => void;
  syncCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      isLoading: false,
      isSyncing: false,
      isDrawerOpen: false,
      error: null,

      addItem: async (item) => {
        if (!useCartStore.persist.hasHydrated()) await useCartStore.persist.rehydrate();
        set({ isLoading: true, error: null });
        try {
          const current = get();
          const duplicate = current.items.find((saved) => saved.variantId === item.variantId && attributesMatch(saved.attributes, item.attributes));

          if (!current.cartId) {
            const created = await createShopifyCart(item);
            if (!created) {
              set({ error: "لم نتمكن من إضافة القطعة. تحققي من توفر المقاس ثم حاولي مرة أخرى." });
              return false;
            }
            const cartItem: CartItem = { ...item, lineId: created.lineId };
            set({ cartId: created.cartId, checkoutUrl: created.checkoutUrl, items: [cartItem], isDrawerOpen: true });
            return true;
          }

          if (duplicate) {
            const nextQuantity = duplicate.quantity + item.quantity;
            const response = await storefrontApiRequest<{ cartLinesUpdate: MutationPayload }>(CART_LINES_UPDATE_MUTATION, {
              cartId: current.cartId,
              lines: [{ id: duplicate.lineId, quantity: nextQuantity }],
            });
            const { userErrors } = response.cartLinesUpdate;
            if (userErrors.length) {
              if (hasExpiredCart(userErrors)) get().clearCart();
              set({ error: "تعذر تحديث السلة؛ حاولي مرة أخرى." });
              return false;
            }
            set({ items: get().items.map((saved) => saved.lineId === duplicate.lineId ? { ...saved, quantity: nextQuantity } : saved), isDrawerOpen: true });
            return true;
          }

          const added = await addLineToShopifyCart(current.cartId, item);
          if (added.userErrors.length) {
            if (hasExpiredCart(added.userErrors)) get().clearCart();
            set({ error: "تعذر إضافة القطعة للسلة؛ حاولي مرة أخرى." });
            return false;
          }
          if (!added.lineId) {
            set({ error: "تعذر تأكيد إضافة القطعة للسلة؛ حاولي مرة أخرى." });
            return false;
          }
          const cartItem: CartItem = { ...item, lineId: added.lineId };
          set({ items: [...get().items, cartItem], checkoutUrl: added.cart?.checkoutUrl ? formatCheckoutUrl(added.cart.checkoutUrl) : current.checkoutUrl, isDrawerOpen: true });
          return true;
        } catch {
          set({ error: "تعذر الاتصال بالمتجر الآن. حاولي مرة أخرى." });
          return false;
        } finally {
          set({ isLoading: false });
        }
      },

      updateQuantity: async (lineId, quantity) => {
        if (quantity <= 0) {
          await get().removeItem(lineId);
          return;
        }
        const { cartId, items } = get();
        if (!cartId || !items.some((item) => item.lineId === lineId)) return;
        set({ isLoading: true, error: null });
        try {
          const result = await storefrontApiRequest<{ cartLinesUpdate: MutationPayload }>(CART_LINES_UPDATE_MUTATION, {
            cartId,
            lines: [{ id: lineId, quantity }],
          });
          const { userErrors } = result.cartLinesUpdate;
          if (userErrors.length) {
            if (hasExpiredCart(userErrors)) get().clearCart();
            set({ error: "تعذر تحديث الكمية؛ حاولي مرة أخرى." });
            return;
          }
          set({ items: get().items.map((item) => item.lineId === lineId ? { ...item, quantity } : item) });
        } catch {
          set({ error: "تعذر تحديث السلة الآن." });
        } finally {
          set({ isLoading: false });
        }
      },

      removeItem: async (lineId) => {
        const { cartId, items } = get();
        if (!cartId || !items.some((item) => item.lineId === lineId)) return;
        set({ isLoading: true, error: null });
        try {
          const result = await storefrontApiRequest<{ cartLinesRemove: MutationPayload }>(CART_LINES_REMOVE_MUTATION, {
            cartId,
            lineIds: [lineId],
          });
          const { userErrors } = result.cartLinesRemove;
          if (userErrors.length) {
            if (hasExpiredCart(userErrors)) get().clearCart();
            set({ error: "تعذر حذف القطعة من السلة." });
            return;
          }
          const remaining = get().items.filter((item) => item.lineId !== lineId);
          remaining.length ? set({ items: remaining }) : get().clearCart();
        } catch {
          set({ error: "تعذر حذف القطعة من السلة الآن." });
        } finally {
          set({ isLoading: false });
        }
      },

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      clearCart: () => set({ items: [], cartId: null, checkoutUrl: null, isDrawerOpen: false }),

      syncCart: async () => {
        const { cartId, isSyncing } = get();
        if (!cartId || isSyncing) return;
        set({ isSyncing: true });
        try {
          const result = await storefrontApiRequest<{ cart: { id: string; totalQuantity: number } | null }>(CART_QUERY, { id: cartId });
          if (!result.cart || result.cart.totalQuantity === 0) get().clearCart();
        } catch {
          set({ error: "تعذر مزامنة السلة الآن؛ ستظل محتوياتها محفوظة." });
        } finally {
          set({ isSyncing: false });
        }
      },
    }),
    {
      name: "hekaya-shopify-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ items: state.items, cartId: state.cartId, checkoutUrl: state.checkoutUrl }),
    },
  ),
);