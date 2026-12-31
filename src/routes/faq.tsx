import { createFileRoute } from "@tanstack/react-router";

import { InfoPageLayout } from "@/components/info-page-layout";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "الأسئلة الشائعة | حكاية للعبايات الخليجية" },
    { name: "description", content: "إجابات حول اختيار المقاس والشحن والدفع والطلبات من حكاية." },
    { property: "og:title", content: "الأسئلة الشائعة | حكاية للعبايات الخليجية" },
    { property: "og:description", content: "إجابات مختصرة على أسئلتك قبل اختيار عبايتك." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: FaqPage,
});

const answers = [
  { question: "كيف أختار المقاس؟", answer: "راجعي دليل المقاسات، وجهّزي طولك ووزنك. جدول كل موديل سيظهر بعد ربط المنتجات الفعلية." },
  { question: "هل أحتاج إلى إنشاء حساب؟", answer: "لا، الطلب السريع مخطط له من دون إنشاء حساب." },
  { question: "هل يتوفر الدفع عند الاستلام؟", answer: "الدفع عند الاستلام ضمن متطلبات المتجر، وسيُفعّل بعد ربط مسار الطلبات." },
  { question: "كيف أدفع عربون الحجز؟", answer: "الحجز بنسبة ٥٠٪ مخطط له عبر Vodafone Cash أو InstaPay؛ لن تظهر بيانات تحويل حتى تصلنا الحسابات الرسمية." },
  { question: "كم تبلغ رسوم الشحن؟", answer: "رسوم كل محافظة ستظهر قبل إرسال الطلب بعد اعتمادها من شركة الشحن." },
];

function FaqPage() {
  return <><StorefrontHeader /><InfoPageLayout eyebrow="الأسئلة الشائعة" title="إجابات على بالك." intro="تفاصيل تساعدكِ تختاري براحة. سنحدّث هذه الإجابات مع تفعيل الكتالوج والشحن والطلب." >
    <div className="faq-list">{answers.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
  </InfoPageLayout><StorefrontFooter /></>;
}