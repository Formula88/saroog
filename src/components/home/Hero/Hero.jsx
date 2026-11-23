import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Button from '../../common/Button/Button'
import Badge from '../../common/Badge/Badge'
import './Hero.scss'

export default function Hero() {
  const heroRef = useRef(null)
  const badgeRef = useRef(null)
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const actionsRef = useRef(null)
  const trustRef = useRef(null)
  const visualRef = useRef(null)
  const floatCardRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(badgeRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.6,
      })
        .from(
          titleRef.current,
          {
            opacity: 0,
            y: 35,
            duration: 0.8,
          },
          '-=0.3',
        )
        .from(
          descRef.current,
          {
            opacity: 0,
            y: 25,
            duration: 0.7,
          },
          '-=0.4',
        )
        .from(
          actionsRef.current.children,
          {
            opacity: 0,
            y: 20,
            stagger: 0.15,
            duration: 0.6,
          },
          '-=0.4',
        )
        .from(
          trustRef.current,
          {
            opacity: 0,
            duration: 0.6,
          },
          '-=0.2',
        )
        .from(
          visualRef.current,
          {
            opacity: 0,
            x: -40,
            scale: 0.95,
            duration: 1,
            ease: 'power2.out',
          },
          '-=1.2',
        )
        .from(
          floatCardRef.current,
          {
            opacity: 0,
            y: 30,
            scale: 0.9,
            duration: 0.8,
            ease: 'back.out(1.7)',
          },
          '-=0.5',
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="container">
        <div className="hero__grid">
          {/* Content Column */}
          <div className="hero__content">
            <div ref={badgeRef} className="hero__badge">
              <Badge variant="primary" icon="verified">
                تولیدکننده تخصصی چسب‌های ساختمانی بر پایه پلیمر
              </Badge>
            </div>

            <h1 ref={titleRef} className="hero__title">
              چسب کاشی و ملات‌های{' '}
              <span className="hero__title-accent">تخصصی ساختمانی</span>{' '}
              ساروج استپادا
            </h1>

            <p ref={descRef} className="hero__desc">
              تولید پیشرفته انواع چسب‌های پرسلان پودری، خمیری و پودرهای بندکشی با بالاترین ضریب چسبندگی و انعطاف‌پذیری، سازگار با شرایط اقلیمی سخت و پروژه‌های شاخص ساختمانی ایران.
            </p>

            <div ref={actionsRef} className="hero__actions">
              <Button
                variant="primary"
                size="lg"
                icon="arrow_back"
                iconPosition="end"
                href="#products"
              >
                مشاهده محصولات و مشخصات
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon="download"
                href="#contact"
              >
                کاتالوگ جامع محصولات
              </Button>
            </div>

            <div ref={trustRef} className="hero__trust">
              <span className="hero__trust-label">استانداردهای تضمین‌شده:</span>
              <div className="hero__trust-items">
                <span className="hero__trust-tag">
                  <span className="material-symbols-outlined">check_circle</span>
                  استاندارد ملی ۱۲۴۹۲
                </span>
                <span className="hero__trust-tag">
                  <span className="material-symbols-outlined">check_circle</span>
                  استاندارد اروپایی EN 12004
                </span>
                <span className="hero__trust-tag">
                  <span className="material-symbols-outlined">check_circle</span>
                  ISO 9001:2015
                </span>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="hero__visual" ref={visualRef}>
            <div className="hero__visual-frame">
              <div className="hero__visual-header">
                <div className="visual-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="visual-badge">SAROOJ ESTEPADA LAB</span>
              </div>

              <div className="hero__visual-canvas">
                <span className="material-symbols-outlined hero__visual-trowel-icon">
                  architecture
                </span>
                <div className="hero__visual-spec-box">
                  <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>
                    speed
                  </span>
                  <span>قدرت چسبندگی کششی: فراتر از ۱.۲ Mpa</span>
                </div>
              </div>
            </div>

            {/* Floating Highlight Card */}
            <div className="hero__visual-float-card" ref={floatCardRef}>
              <div className="float-icon">
                <span className="material-symbols-outlined">military_tech</span>
              </div>
              <div className="float-text">
                <strong>+۱۵ سال سابقه مهندسی</strong>
                <span>بیش از ۵۰۰ پروژه شاخص ملی</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
