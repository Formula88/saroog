import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '../../common/Button/Button'
import './CtaSection.scss'

gsap.registerPlugin(ScrollTrigger)

export default function CtaSection() {
  const sectionRef = useRef(null)
  const boxRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(boxRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
        opacity: 0,
        scale: 0.94,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="cta-section" ref={sectionRef}>
      <div className="container">
        <div className="cta-section__box" ref={boxRef}>
          <div className="cta-section__content">
            <div className="cta-section__tag">
              <span className="material-symbols-outlined">headset_mic</span>
              <span>مشاوره تخصصی و سفارش عمده</span>
            </div>

            <h2 className="cta-section__title">
              نیاز به راهنمایی در انتخاب چسب و ملات مناسب پروژه خود دارید؟
            </h2>

            <p className="cta-section__desc">
              مهندسان فنی و مشاوران ساروج استپادا آماده ارائه مشاوره رایگان، بررسی شرایط اجرایی و ارسال نمونه تست به کارگاه‌های ساختمانی سراسر کشور هستند.
            </p>

            <div className="cta-section__actions">
              <Button
                variant="white"
                size="lg"
                icon="call"
                href="tel:02188456789"
              >
                تماس مستقیم با واحد فنی (۰۲۱-۸۸۴۵۶۷۸۹)
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon="description"
                style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#FFFFFF' }}
                href="#products"
              >
                درخواست کاتالوگ و فرمولاسیون ویژه
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
