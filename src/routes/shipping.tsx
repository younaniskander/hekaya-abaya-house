import { createFileRoute } from "@tanstack/react-router";

import { InfoPageLayout } from "@/components/info-page-layout";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/shipping")({
  head: () => ({ meta: [
    { title: "سياسة الشحن | حكاية للعبايات الخليجية" },
    { name: "description", content: "معلومات الشحن إلى محافظات مصر من حكاية للعبايات الخليجية." },
    { property: "og:title", content: "سياسة الشحن | حكاية للعبايات الخليجية" },
    { property: "og:description", content: "رسوم الشحن ومدته ستظهران قبل تأكيد الطلب بعد اعتماد شركة الشحن." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ShippingPage,
});

function ShippingPage() {
  return <><StorefrontHeader /><InfoPageLayout eyebrow="سياسة الشحن" title="حكايتك جاية لحد بابك." intro="التوصيل مستهدف لجميع المحافظات. أضيفت أسماء المحافظات إلى النظام، لكن الرسوم والمدة ما زالتا بانتظار اعتماد شركة الشحن." lines={[
    "سيظهر سعر الشحن للمحافظة المختارة قبل تأكيد الطلب.",
    "لن نعرض رسومًا أو مدة تقديرية على أنها سعر نهائي قبل اعتمادها.",
    "بيانات شركة الشحن وإنشاء البوليصة غير مفعّلة في هذه المعاينة.",
  ]}><div className="size-note"><strong>قبل الإطلاق</strong><p>نحتاج قائمة رسوم كل محافظة ومدة التوصيل وبيانات شركة الشحن التي سيُنشأ منها البوليصة.</p></div></InfoPageLayout><StorefrontFooter /></>;
}