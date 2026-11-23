import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STATS } from '../../../constants/data'
import Button from '../../common/Button/Button'
import './Intro.scss'

gsap.registerPlugin(ScrollTrigger)

export default function Intro() {
  const introRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Content entrance
      gsap.from('.intro__content', {
        scrollTrigger: {
          trigger: introRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        x: 40,
        duration: 0.8,
        ease: 'power2.out',
      })

      // Stats Cards entrance and count-up
      const cards = statsRef.current?.querySelectorAll('.intro__stat-card')
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
          },
          opacity: 0,
          y: 40,
          stagger: 0.15,
          duration: 0.7,
          ease: 'back.out(1.5)',
        })
      }
    }, introRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="intro section-wrapper" id="intro" ref={introRef}>
      <div className="container">
        <div className="intro__grid">
          {/* Content Column */}
          <div className="intro__content">
            <div className="section-header__tag">
              <span className="material-symbols-outlined">factory</span>
              <span>معرفی ساروج استپادا</span>
            </div>

            <h2 className="section-header__title" style={{ textAlign: 'right' }}>
              تعهد به کیفیت مهندسی و{' '}
              <span>فرمولاسیون پایدار</span>
            </h2>

            <p>
              شرکت ساروج استپادا به عنوان یکی از برترین مجموعه‌های تولیدی دانش‌بنیان در حوزه شیمی ساختمان، با بهره‌گیری از تجهیزات اتوماتیک مدرن و خطوط ترکیب پودری و مایع استاندارد، نیاز صنعت ساختمانی کشور به محصولات چسبنده پرمقاومت را تامین می‌نماید.
            </p>
            <p>
              تمامی مواد اولیه، از جمله رزین‌های وارداتی با ویسکوزیته کنترل‌شده، سنگدانه‌های سیلیسی میکرونیزه و ادتیوهای ضد روان‌شدگی، پیش از ورود به چرخه تولید در آزمایشگاه مجهز ارزیابی و کنترل می‌گردند.
            </p>

            <ul className="intro__features-list">
              <li>
                <span className="material-symbols-outlined">verified</span>
                کنترل کیفی پیوسته بر اساس استاندارد اروپایی EN 12004
              </li>
              <li>
                <span className="material-symbols-outlined">verified</span>
                فاقد ترکیبات آلی فرار مضر (Low VOC) و دوستدار محیط‌زیست
              </li>
              <li>
                <span className="material-symbols-outlined">verified</span>
                پشتیبانی فنی در محل پروژه و ضمانت کیفیت چسبندگی
              </li>
            </ul>

            <div style={{ marginTop: '16px' }}>
              <Button
                variant="outline"
                size="md"
                icon="arrow_back"
                iconPosition="end"
                href="#why-us"
              >
                بررسی مزایای رقابتی
              </Button>
            </div>
          </div>

          {/* Stats Column */}
          <div className="intro__stats" ref={statsRef}>
            {STATS.map(stat => (
              <div key={stat.id} className="intro__stat-card">
                <span className="intro__stat-card-number">
                  {stat.suffix}
                  {stat.value}
                </span>
                <span className="intro__stat-card-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
