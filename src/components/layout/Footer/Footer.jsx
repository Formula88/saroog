import { NAV_LINKS } from '../../../constants/data'
import './Footer.scss'

export default function Footer() {
  const categories = [
    'چسب کاشی پودری پرسلان',
    'چسب کاشی خمیری ضدآب',
    'پودر بندکشی آنتی‌باکتریال',
    'چسب اسلب و سنگ طبیعی',
    'رزین و چسب بتن استحکامی',
    'عایق‌های دوجزیی استخری',
  ]

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Info */}
          <div className="footer__brand">
            <div className="header__logo">
              <div className="header__logo-mark">س</div>
              <div className="header__logo-text">
                <strong>ساروج استپادا</strong>
                <span>چسب و ملات‌های ساختمانی</span>
              </div>
            </div>
            <p className="footer__brand-desc">
              تولیدکننده انواع چسب‌های کاشی، ملات‌های تخصصی، چسب پرسلان و افزودنی‌های بتن با بهره‌گیری از فرمولاسیون پیشرفته اروپایی و کنترل کیفی پیوسته آزمایشگاهی.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer__col-title">لینک‌های سریع</h4>
            <ul className="footer__links">
              {NAV_LINKS.map(link => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="footer__col-title">دسته‌بندی محصولات</h4>
            <ul className="footer__links">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <a href="#products">{cat}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer__col-title">ارتباط با کارخانه و دفتر</h4>
            <div className="footer__contact">
              <div className="footer__contact-item">
                <span className="material-symbols-outlined">call</span>
                <div>
                  <div>دفتر فروش مرکزی:</div>
                  <a href="tel:02188456789">۰۲۱-۸۸۴۵۶۷۸۹</a>
                </div>
              </div>
              <div className="footer__contact-item">
                <span className="material-symbols-outlined">mail</span>
                <div>
                  <a href="mailto:info@saroojestepada.com">info@saroojestepada.com</a>
                </div>
              </div>
              <div className="footer__contact-item">
                <span className="material-symbols-outlined">location_on</span>
                <div>
                  تهران، شهرک صنعتی شمس‌آباد، بلوار بوستان، گلبن ۲۰
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} ساروج استپادا. تمامی حقوق محفوظ است.</p>
          <div className="footer__bottom-standards">
            <span>استاندارد ملی ۱۲۴۹۲</span>
            <span>•</span>
            <span>استاندارد اروپایی EN 12004</span>
            <span>•</span>
            <span>گواهینامه ISO 9001</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
