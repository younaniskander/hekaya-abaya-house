export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyOption {
  name: string;
  value: string;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  price: ShopifyMoney;
  compareAtPrice: ShopifyMoney | null;
  availableForSale: boolean;
  selectedOptions: ShopifyOption[];
}

export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  handle: string;
  priceRange: { minVariantPrice: ShopifyMoney };
  images: { edges: Array<{ node: { url: string; altText: string | null } }> };
  variants: { edges: Array<{ node: ShopifyVariant }> };
  options: Array<{ name: string; values: string[] }>;
}

const SHOPIFY_API_VERSION = "2026-10";
const SHOPIFY_STORE_PERMANENT_DOMAIN = "te8h-1t3s9s-iw.myshopify.com";
const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
const SHOPIFY_STOREFRONT_TOKEN = "2ce4654a58155f87c6edb3443a698309";

interface GraphQLResponse<T> {
  data: T;
  errors?: Array<{ message: string }>;
}

export async function storefrontApiRequest<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) throw new Error("تعذر الاتصال بمتجر Shopify. حاولي مرة أخرى لاحقًا.");

  const payload = (await response.json()) as GraphQLResponse<T>;
  if (payload.errors?.length) throw new Error("تعذر تحميل بيانات المتجر حاليًا.");
  return payload.data;
}

const PRODUCT_FIELDS = `
  id
  title
  description
  handle
  priceRange { minVariantPrice { amount currencyCode } }
  images(first: 8) { edges { node { url altText } } }
  variants(first: 100) {
    edges {
      node {
        id
        title
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        availableForSale
        selectedOptions { name value }
      }
    }
  }
  options { name values }
`;

export const PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first) {
      edges { node { ${PRODUCT_FIELDS} } }
    }
  }
`;

export const PRODUCT_QUERY = `
  query GetProduct($handle: String!) {
    product(handle: $handle) { ${PRODUCT_FIELDS} }
  }
`;

export async function getShopifyProducts(): Promise<ShopifyProduct[]> {
  const result = await storefrontApiRequest<{
    products: { edges: Array<{ node: ShopifyProduct }> };
  }>(PRODUCTS_QUERY, { first: 40 });
  return result.products.edges.map((edge) => edge.node);
}

export async function getShopifyProduct(handle: string): Promise<ShopifyProduct | null> {
  const result = await storefrontApiRequest<{ product: ShopifyProduct | null }>(PRODUCT_QUERY, { handle });
  return result.product;
}

export function shopifyProductsQueryOptions() {
  return {
    queryKey: ["shopify", "products"] as const,
    queryFn: getShopifyProducts,
    staleTime: 60_000,
  };
}

export function shopifyProductQueryOptions(handle: string) {
  return {
    queryKey: ["shopify", "product", handle] as const,
    queryFn: () => getShopifyProduct(handle),
    staleTime: 60_000,
  };
}

export function formatShopifyPrice(price: ShopifyMoney): string {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: price.currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(price.amount));
}