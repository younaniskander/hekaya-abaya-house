import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";

import blackAbaya from "@/assets/hekaya-abaya-black.webp.asset.json";
import oliveAbaya from "@/assets/hekaya-abaya-olive.webp.asset.json";
import occasionAbaya from "@/assets/hekaya-abaya-occasion.webp.asset.json";
import brandStory from "@/assets/hekaya-brand-story.mp4.asset.json";
import storyPoster from "@/assets/hekaya-brand-story-poster.jpg.asset.json";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "حكاية للعبايات الخليجية | عبايتكِ حكايتكِ" },
      { name: "description", content: "اكتشفي روح حكاية للعبايات الخليجية، وألقي نظرة على القصة ودليل المقاسات." },
      { property: "og:title", content: "حكاية للعبايات الخليجية | عبايتكِ حكايتكِ" },
      { property: "og:description", content: "عبايتكِ… حكايتكِ. اكتشفي تفاصيل من عالم حكاية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const categories = [
  { title: "عبايات سودا", note: "أناقة هادئة لكل يوم", image: blackAbaya.url, label: "٠١" },
  { title: "عبايات ملونة", note: "درجات تعبّر عنكِ", image: oliveAbaya.url, label: "٠٢" },
  { title: "عبايات مناسبات", note: "تفاصيل للحظات المميزة", image: occasionAbaya.url, label: "٠٣" },
  { title: "الأكثر مبيعًا", note: "تُحدّد بعد ربط الكتالوج", image: blackAbaya.url, label: "٠٤" },
];

const sampleProducts = [
  { title: "عباية سوداء — نموذج عرض", image: blackAbaya.url, group: "الأكثر مبيعًا" },
  { title: "عباية زيتونية — نموذج عرض", image: oliveAbaya.url, group: "وصل حديثًا" },
  { title: "عباية مناسبات — نموذج عرض", image: occasionAbaya.url, group: "الأكثر مبيعًا" },
];

function HomePage() {
  const [productView, setProductView] = useState<"bestsellers" | "new">("bestsellers");
  const displayedProducts = sampleProducts.filter((product) =>
    productView === "bestsellers" ? product.group === "الأكثر مبيعًا" : product.group === "وصل حديثًا",
  );

  return (
    <>
      <StorefrontHeader />
      <main>
        <section className="store-hero" aria-labelledby="hero-title">
          <div className="store-hero-inner">
            <div className="store-hero-copy">
              <p className="eyebrow">حكاية تبدأ من أول خيط</p>
              <h1 id="hero-title">عبايتكِ…<br /><em>حكايتكِ.</em></h1>
              <p className="hero-description">تفاصيل خليجية بروح دافئة، ومساحة لاختيار عباية تشبهكِ.</p>
              <Link className="button button-primary" to="/" hash="products">
                تسوّقي الآن <ArrowLeft size={17} aria-hidden="true" />
              </Link>
              <p className="sample-notice">صور العرض توضيحية، والكتالوج الحقيقي سيظهر بعد ربط Shopify.</p>
            </div>
            <div className="store-hero-media">
              <img src={blackAbaya.url} alt="صورة توضيحية لعباية سوداء بتطريز نحاسي" width="1024" height="1536" fetchPriority="high" />
              <span className="image-caption">صورة توضيحية وليست من الكتالوج</span>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>أناقة تحمل حكاية</span><span className="hero-bottomline-mark" aria-hidden="true" />
            <span>حكاية للعبايات الخليجية</span>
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
            <div><p className="eyebrow">من عالم حكاية</p><h2 id="products-title">تصاميم <em>تُحبّ.</em></h2></div>
            <div className="product-switch" role="group" aria-label="طريقة عرض صور المعاينة">
              <button type="button" className={productView === "bestsellers" ? "is-selected" : ""} onClick={() => setProductView("bestsellers")}>الأكثر مبيعًا</button>
              <button type="button" className={productView === "new" ? "is-selected" : ""} onClick={() => setProductView("new")}>وصل حديثًا</button>
            </div>
          </div>
          <div className="preview-label">صور وأسماء توضيحية — ليست منتجات متاحة للبيع</div>
          <div className="product-grid">
            {displayedProducts.map((product) => (
              <article className="preview-product" key={product.title}>
                <div className="preview-product-image">
                  <img src={product.image} alt={product.title} loading="lazy" width="1024" height="1536" />
                  <span className="preview-product-badge">نموذج بصري</span>
                </div>
                <div className="preview-product-copy"><h3>{product.title}</h3><span>السعر والتفاصيل بعد ربط الكتالوج</span></div>
              </article>
            ))}
          </div>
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
