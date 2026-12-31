import { createFileRoute } from "@tanstack/react-router";

import { InfoPageLayout } from "@/components/info-page-layout";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/size-guide")({
  head: () => ({ meta: [
    { title: "دليل المقاسات | حكاية للعبايات الخليجية" },
    { name: "description", content: "تعرفي كيف تقيسين طولك ووزنك قبل اختيار مقاس العباية." },
    { property: "og:title", content: "دليل المقاسات | حكاية للعبايات الخليجية" },
    { property: "og:description", content: "إرشادات بسيطة تساعدكِ على تجهيز بيانات مقاسك." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SizeGuidePage,
});

function SizeGuidePage() {
  return <><StorefrontHeader /><InfoPageLayout eyebrow="دليل المقاسات" title="عبايتك على مقاسك." intro="خذي قياساتك بهدوء؛ سيظهر جدول كل موديل بعد اعتماد كتالوج المنتجات." lines={[
    "الطول: قيسي من أعلى الكتف حتى الطول الذي تفضلينه للعباية.",
    "الوزن: أدخليه مع طولك عند الطلب حتى يساعدك فريق حكاية في المراجعة.",
    "المقاسات والأوزان المناسبة تختلف من تصميم لآخر؛ الجدول النهائي ينتظر بيانات المنتجات الفعلية.",
  ]}><div className="size-note"><strong>مهم قبل الطلب</strong><p>سيُطلب الطول والوزن لكل قطعة في نموذج الطلب، ولن يُرسل الطلب بدونهما.</p></div></InfoPageLayout><StorefrontFooter /></>;
}