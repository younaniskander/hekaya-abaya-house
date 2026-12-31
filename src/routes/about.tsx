import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import brandStory from "@/assets/hekaya-brand-story.mp4.asset.json";
import storyPoster from "@/assets/hekaya-brand-story-poster.jpg.asset.json";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "من نحن | حكاية للعبايات الخليجية" },
    { name: "description", content: "شاهدي لمحة من رحلة تصميم العباية في أتيليه حكاية." },
    { property: "og:title", content: "من نحن | حكاية للعبايات الخليجية" },
    { property: "og:description", content: "من أول خط في الباترون إلى آخر غرزة." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

const chapters = [
  { number: "٠١", title: "الباترون", text: "تبدأ الحكاية بخطوط مرتبة وقياسات لها مكانها." },
  { number: "٠٢", title: "الرسم", text: "تتحول الفكرة إلى شكل يوازن بين الحضور وراحة الحركة." },
  { number: "٠٣", title: "تثبيت القماش", text: "نرى انسياب القماش على المانيكان ونراجع التفاصيل." },
  { number: "٠٤", title: "الخياطة", text: "تكتمل الحكاية غرزة بعد غرزة." },
];

function AboutPage() {
  return (
    <>
      <StorefrontHeader />
      <main className="about-page">
        <section className="about-intro content-section">
          <p className="eyebrow">حكاية البراند</p>
          <h1>من أول خيط،<br /><em>تبدأ الحكاية.</em></h1>
          <p>لقطة من الأتيليه تروي تفاصيل رحلة العباية، من الفكرة إلى الخياطة.</p>
        </section>
        <section className="about-film content-section" aria-label="فيديو قصة الأتيليه">
          <video className="about-story-video" controls playsInline preload="none" poster={storyPoster.url} aria-label="فيديو مراحل تصميم وخياطة العباية">
            <source src={brandStory.url} type="video/mp4" />
            المتصفح لا يدعم تشغيل الفيديو.
          </video>
          <p className="video-caption">الفيديو المرفق في ملف المتجر</p>
        </section>
        <section className="chapter-section content-section" aria-labelledby="chapter-title">
          <p className="eyebrow">رحلة من الأتيليه</p><h2 id="chapter-title">كل خطوة <em>لها حكاية.</em></h2>
          <div className="chapter-grid">{chapters.map((chapter) => (
            <article className="chapter-card" key={chapter.number}>
              <span>{chapter.number}</span><div><h3>{chapter.title}</h3><p>{chapter.text}</p></div>
            </article>
          ))}</div>
        </section>
        <section className="about-outro">
          <p className="eyebrow">من أيدينا… ليكي</p><h2>وكل غرزة فيها<br /><em>حكاية تستاهل تتحكي.</em></h2>
          <Link className="button button-primary" to="/" hash="products">شاهدي المعاينة <ArrowLeft size={16} aria-hidden="true" /></Link>
        </section>
      </main>
      <StorefrontFooter />
    </>
  );
}