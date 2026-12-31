import { Link } from "@tanstack/react-router";

import logo from "@/assets/hekaya-logo.png.asset.json";

export function StorefrontFooter() {
  return (
    <footer className="store-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={logo.url} alt="حكاية للعبايات الخليجية" width="327" height="445" loading="lazy" />
          <p>حكاية خليجية تبدأ من أول خيط… وتكمل معاكي.</p>
          <small>صور العرض الحالية توضيحية، والكتالوج الحقيقي سيُضاف بعد الربط.</small>
        </div>
        <div className="footer-column">
          <h2>خليكي قريبة</h2>
          <Link to="/about">من نحن</Link>
          <Link to="/size-guide">دليل المقاسات</Link>
          <Link to="/" hash="categories">التشكيلة</Link>
        </div>
        <div className="footer-column">
          <h2>مساعدتك</h2>
          <Link to="/shipping">سياسة الشحن</Link>
          <Link to="/returns">الاستبدال والاسترجاع</Link>
          <Link to="/faq">الأسئلة الشائعة</Link>
          <Link to="/contact">تواصلي معنا</Link>
        </div>
        <div className="footer-contact">
          <h2>خليكي على تواصل</h2>
          <p>تُضاف روابط واتساب وفيسبوك وإنستجرام الرسمية بعد استلامها.</p>
          <span>لا توجد روابط تواصل مفعّلة في المعاينة بعد.</span>
        </div>
      </div>
      <div className="footer-bottom"><span>© حكاية للعبايات الخليجية</span><span>صُنعت بحب</span><Link to="/">العودة للأعلى ↑</Link></div>
    </footer>
  );
}