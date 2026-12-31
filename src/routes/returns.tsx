import { createFileRoute } from "@tanstack/react-router";

import { InfoPageLayout } from "@/components/info-page-layout";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [
    { title: "الاستبدال والاسترجاع | حكاية للعبايات الخليجية" },
    { name: "description", content: "تفاصيل سياسة الاستبدال والاسترجاع لدى حكاية للعبايات الخليجية." },
    { property: "og:title", content: "الاستبدال والاسترجاع | حكاية للعبايات الخليجية" },
    { property: "og:description", content: "تعرفي على سياسة الاستبدال والاسترجاع بعد اعتمادها قبل الإطلاق." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ReturnsPage,
});

function ReturnsPage() {
  return <><StorefrontHeader /><InfoPageLayout eyebrow="الاستبدال والاسترجاع" title="راحتك جزء من الحكاية." intro="نريد أن تكون خطوات ما بعد الاستلام واضحة لكِ. تفاصيل السياسة النهائية لم تصل بعد، لذلك لا نعرض شروطًا أو مددًا غير معتمدة." lines={[
    "ستُنشر مدة طلب الاستبدال أو الاسترجاع بعد اعتمادها.",
    "شروط حالة القطعة ورسوم الشحن للإرجاع تحتاج تأكيدًا من إدارة العلامة.",
    "تواصلي مع حكاية عبر القنوات الرسمية بعد إضافتها إلى الموقع.",
  ]} /><StorefrontFooter /></>;
}