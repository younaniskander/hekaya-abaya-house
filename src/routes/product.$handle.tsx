import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";

import { ProductPurchaseForm } from "@/components/product-purchase-form";
import { ShopifyProductCard } from "@/components/shopify-product-card";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { formatShopifyPrice, shopifyProductQueryOptions, shopifyProductsQueryOptions } from "@/lib/shopify";

export const Route = createFileRoute("/product/$handle")({
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(shopifyProductQueryOptions(params.handle));
    if (!product) throw notFound();
    await context.queryClient.ensureQueryData(shopifyProductsQueryOptions());
    return product;
  },
  head: ({ loaderData }) => {
    const title = loaderData?.title ?? "عباية حكاية";
    const description = loaderData?.description || `تعرّفي على تفاصيل ${title} من حكاية.`;
    const image = loaderData?.images.edges[0]?.node.url;
    return {
      meta: [
        { title: `${title} | Hekaya` },
        { name: "description", content: description.slice(0, 155) },
        { property: "og:title", content: `${title} | Hekaya` },
        { property: "og:description", content: description.slice(0, 155) },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
    };
  },
  errorComponent: () => <ProductPageMessage title="تعذر تحميل تفاصيل المنتج" />,
  notFoundComponent: () => <ProductPageMessage title="المنتج غير متاح حاليًا" />,
  component: ProductPage,
});

function ProductPage() {
  const { handle } = Route.useParams();
  const { data: product } = useSuspenseQuery(shopifyProductQueryOptions(handle));
  const { data: allProducts } = useSuspenseQuery(shopifyProductsQueryOptions());
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  if (!product) return <ProductPageMessage title="المنتج غير متاح حاليًا" />;

  const images = product.images.edges.map(({ node }) => node);
  const activeImage = images[activeImageIndex];
  const suggestions = allProducts.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <>
      <StorefrontHeader />
      <main className="product-page content-section">
        <Link className="product-back-link" to="/" hash="products"><ArrowRight size={16} aria-hidden="true" /> العودة للتشكيلة</Link>
        <div className="product-detail-grid">
          <div className="product-gallery">
            <div className="product-main-image">
              {activeImage ? <img src={activeImage.url} alt={activeImage.altText ?? product.title} width="1000" height="1300" fetchPriority="high" /> : <div className="shopify-image-empty">H</div>}
            </div>
            {images.length > 1 && (
              <div className="product-thumbnails" aria-label="صور المنتج">
                {images.map((image, index) => (
                  <button
                    type="button"
                    key={image.url}
                    className={index === activeImageIndex ? "is-selected" : ""}
                    aria-label={`عرض الصورة ${index + 1} من ${images.length}`}
                    aria-pressed={index === activeImageIndex}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <img src={image.url} alt="" width="96" height="120" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <section className="product-details" aria-labelledby="product-title">
            <p className="eyebrow">Hekaya — حكاية للعبايات الخليجية</p>
            <h1 id="product-title">{product.title}</h1>
            <p className="product-price">تبدأ من {formatShopifyPrice(product.priceRange.minVariantPrice)}</p>
            <ProductPurchaseForm product={product} />
            <div className="product-order-notes">
              <p>الشحن وخيارات الدفع المتاحة تظهر قبل إتمام الطلب.</p>
              <p>الطول والوزن يُرسلان مع تفاصيل القطعة لمراجعة الطلب.</p>
            </div>
            {product.description && <div className="product-description"><h2>تفاصيل العباية</h2><p>{product.description}</p></div>}
          </section>
        </div>
        {suggestions.length > 0 && (
          <section className="similar-products" aria-labelledby="similar-products-title">
            <p className="eyebrow">اختيارات أخرى</p>
            <h2 id="similar-products-title">قد تعجبكِ أيضًا</h2>
            <div className="product-grid">{suggestions.map((item) => <ShopifyProductCard key={item.id} product={item} />)}</div>
          </section>
        )}
      </main>
      <StorefrontFooter />
    </>
  );
}

function ProductPageMessage({ title }: { title: string }) {
  return (
    <>
      <StorefrontHeader />
      <main className="catalog-empty" role="status"><h1>{title}</h1><p>ارجعي للتشكيلة وحاولي مرة أخرى.</p><Link className="button button-primary" to="/">العودة للتشكيلة</Link></main>
      <StorefrontFooter />
    </>
  );
}