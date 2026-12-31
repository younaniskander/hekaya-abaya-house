import { createFileRoute } from "@tanstack/react-router";

import { InfoPageLayout } from "@/components/info-page-layout";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "تواصلي معنا | حكاية للعبايات الخليجية" },
    { name: "description", content: "طرق التواصل مع فريق حكاية للعبايات الخليجية." },
    { property: "og:title", content: "تواصلي معنا | حكاية للعبايات الخليجية" },
    { property: "og:description", content: "تُضاف قنوات التواصل الرسمية هنا قبل استقبال الطلبات." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  return <><StorefrontHeader /><InfoPageLayout eyebrow="تواصلي معنا" title="إحنا هنا عشانك." intro="عندك سؤال عن القماش أو المقاس؟ ستظهر قنوات التواصل الرسمية هنا قبل استقبال الطلبات." lines={[
    "رقم واتساب وروابط فيسبوك وإنستجرام لم تُضف بعد.",
    "لن نعرض رابطًا تجريبيًا قد يرسل رسالتك إلى جهة أخرى.",
    "يمكنكِ استخدام دليل المقاسات لمراجعة ما يلزمكِ قبل الطلب.",
  ]} /><StorefrontFooter /></>;
}