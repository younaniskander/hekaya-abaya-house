import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";

import blackAbaya from "@/assets/hekaya-abaya-black.webp.asset.json";
import oliveAbaya from "@/assets/hekaya-abaya-olive.webp.asset.json";
import occasionAbaya from "@/assets/hekaya-abaya-occasion.webp.asset.json";
import brandStory from "@/assets/hekaya-brand-story.mp4.asset.json";
import storyPoster from "@/assets/hekaya-brand-story-poster.jpg.asset.json";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { ShopifyProductCard } from "@/components/shopify-product-card";
import { shopifyProductsQueryOptions } from "@/lib/shopify";
import { useSuspenseQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(shopifyProductsQueryOptions()),
  head: () => ({
    meta: [
      { title: "Hekaya | حكاية للعبايات الخليجية" },
      { name: "description", content: "اكتشفي تشكيلة حكاية للعبايات الخليجية، وتسوّقي من الكتالوج الرسمي." },
      { property: "og:title", content: "Hekaya | حكاية للعبايات الخليجية" },
      { property: "og:description", content: "تسوّقي عبايات حكاية من الكتالوج الفعلي." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: () => <CatalogError />,
  notFoundComponent: () => <CatalogError />,
  component: HomePage,
});

const categories = [
  { title: "عبايات سودا", note: "أناقة هادئة لكل يوم", image: blackAbaya.url, label: "٠١" },
  { title: "عبايات ملونة", note: "درجات تعبّر عنكِ", image: oliveAbaya.url, label: "٠٢" },
  { title: "عبايات مناسبات", note: "تفاصيل للحظات المميزة", image: occasionAbaya.url, label: "٠٣" },
  { title: "الأكثر مبيعًا", note: "تُحدّد بعد ربط الكتالوج", image: blackAbaya.url, label: "٠٤" },
];

function HomePage() {
  const { data: products } = useSuspenseQuery(shopifyProductsQueryOptions());
  const [isHeroPlaying, setIsHeroPlaying] = useHeroMotionPreference();
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (isHeroPlaying) void video.play().catch(() => setIsHeroPlaying(false));
    else video.pause();
  }, [isHeroPlaying]);

  return (
    <>
      <StorefrontHeader />
      <main>
        <section className="store-hero" aria-labelledby="hero-title">
          <div className="store-hero-inner">
            <div className="store-hero-copy">
              <p className="eyebrow">Hekaya — حكاية للعبايات الخليجية</p>
              <h1 id="hero-title">عبايتكِ…<br /><em>حكايتكِ.</em></h1>
              <p className="hero-description">تفاصيل خليجية بروح دافئة، ومساحة لاختيار عباية تشبهكِ.</p>
              <Link className="button button-primary" to="/" hash="products">
                تسوّقي الآن <ArrowLeft size={17} aria-hidden="true" />
              </Link>
              <p className="sample-notice">تصفّحي المنتجات المتاحة من متجر حكاية.</p>
            </div>
            <div className="store-hero-media">
              <video
                ref={heroVideoRef}
                autoPlay={isHeroPlaying}
                muted
                loop
                playsInline
                preload="auto"
                poster={storyPoster.url}
                aria-label="لقطة قصيرة من فيديو أتيليه حكاية"
              >
                <source src={brandStory.url} type="video/mp4" />
              </video>
              <button
                className="hero-motion-toggle"
                type="button"
                onClick={() => setIsHeroPlaying((playing) => !playing)}
              >
                {isHeroPlaying ? "إيقاف حركة الفيديو" : "تشغيل حركة الفيديو"}
              </button>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>أناقة تحمل حكاية</span><span className="hero-bottomline-mark" aria-hidden="true" />
            <span>Hekaya — عبايتكِ حكايتكِ</span>
          </div>
        </section>

        <div className="promise-strip" aria-label="معلومات الطلب">
          <span>شحن لجميع المحافظات</span><i aria-hidden="true" />
          <span>دفع عند الاستلام</span><i aria-hidden="true" />
          <span>حجز ٥٠٪</span>
        </div>

        <section className="content-section categories-section" id="categories" aria-labelledby="categories-title">
          <div className="section-heading">
            <div><p className="eyebrow">اختاري حكايتك</p><h2 id="categories-title">لكل يوم، <em>تفصيلة.</em></h2></div>
            <Link className="text-link" to="/" hash="products">شاهدي المعاينة <ArrowLeft size={15} aria-hidden="true" /></Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link className="category-card" to="/" hash="products" key={category.title}>
                <img src={category.image} alt="" loading="lazy" width="1024" height="1536" />
                <span className="category-shade" aria-hidden="true" />
                <span className="category-number">{category.label}</span>
                <span className="category-copy"><small>{category.note}</small><strong>{category.title}</strong></span>
                <ArrowUpLeft className="category-arrow" size={19} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="section-disclaimer">التصنيفات والمنتجات المعروضة للتصميم فقط إلى أن يصل كتالوج Shopify الفعلي.</p>
        </section>

        <section className="content-section products-section" id="products" aria-labelledby="products-title">
          <div className="section-heading products-heading">
            <div><p className="eyebrow">اختاري إطلالتك</p><h2 id="products-title">تشكيلة <em>حكاية.</em></h2></div>
            <span className="catalog-count">{products.length} منتج</span>
          </div>
          {products.length ? (
            <div className="product-grid">
              {products.map((product) => <ShopifyProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="catalog-empty" role="status">
              <span className="catalog-empty-mark" aria-hidden="true">H</span>
              <h3>لسه مفيش منتجات في المتجر</h3>
              <p>اكتبي هنا اسم العباية وسعرها وتفاصيلها، وسأضيف منتجًا حقيقيًا إلى متجر Shopify.</p>
              <span>لن تظهر أي منتجات توضيحية على أنها متاحة للشراء.</span>
            </div>
          )}
        </section>

        <section className="atelier-feature" aria-labelledby="atelier-title">
          <div className="atelier-copy">
            <p className="eyebrow">من الأتيليه لقلبك</p>
            <h2 id="atelier-title">كل تفصيلة<br /><em>وراها حكاية.</em></h2>
            <p>من رسم الباترون لآخر غرزة، تابعي لقطة من رحلة صناعة العباية.</p>
            <Link className="text-link" to="/about">اكتشفي حكاية البراند <ArrowLeft size={15} aria-hidden="true" /></Link>
          </div>
          <div className="atelier-video-wrap">
            <video controls playsInline preload="none" poster={storyPoster.url} aria-label="فيديو مراحل تصميم وخياطة العباية">
              <source src={brandStory.url} type="video/mp4" />
              المتصفح لا يدعم تشغيل الفيديو.
            </video>
            <span className="image-caption">فيديو من الأرشيف المرفق</span>
          </div>
        </section>

        <section className="content-section reviews-section" aria-labelledby="reviews-title">
          <p className="eyebrow">كلام من القلب</p>
          <h2 id="reviews-title">حكاياتكن <em>تفرّحنا.</em></h2>
          <div className="reviews-empty"><span className="review-mark" aria-hidden="true">HA</span><p>مكان لآراء عميلات حقيقية</p><small>لن نعرض تقييمات تجريبية. تُضاف المراجعات بعد جمعها وموافقة صاحباتها.</small></div>
        </section>

        <section className="measure-cta" aria-labelledby="measure-title">
          <div><p className="eyebrow">مقاسك يفرق</p><h2 id="measure-title">خلّيها <em>مظبوطة عليكِ.</em></h2><p>دليل واضح يساعدكِ على تجهيز الطول والوزن لاختيار المقاس المناسب.</p></div>
          <Link className="button button-light" to="/size-guide">دليل المقاسات <ArrowLeft size={16} aria-hidden="true" /></Link>
        </section>
      </main>
      <StorefrontFooter />
    </>
  );
}

function useHeroMotionPreference() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return [isPlaying, setIsPlaying] as const;
}

function CatalogError() {
  return (
    <>
      <StorefrontHeader />
      <main className="catalog-empty" role="alert">
        <h1>تعذر تحميل التشكيلة الآن</h1>
        <p>جرّبي تحديث الصفحة بعد قليل.</p>
      </main>
      <StorefrontFooter />
    </>
  );
}
