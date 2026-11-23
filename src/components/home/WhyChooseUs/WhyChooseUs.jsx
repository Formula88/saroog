import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ADVANTAGES } from '../../../constants/data'
import AdvantageCard from '../../common/AdvantageCard/AdvantageCard'
import './WhyChooseUs.scss'

gsap.registerPlugin(ScrollTrigger)

export default function WhyChooseUs() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.advantage-card')
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
          opacity: 0,
          y: 40,
          scale: 0.96,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power2.out',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="why-choose-us section-wrapper" id="why-us" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-header__tag">
            <span className="material-symbols-outlined">stars</span>
            <span>مزایای رقابتی و مهندسی</span>
          </div>
          <h2 className="section-header__title">
            چرا متخصصان ساختمان <span>ساروج استپادا</span> را برمی‌گزینند؟
          </h2>
          <p className="section-header__desc">
            ترکیب رزین‌های باکیفیت جهانی، فرمولاسیون تطبیقی با آب‌وهوای بومی و آزمایشگاه‌های پیشرفته تضمین‌کننده اطمینان و پایداری همیشگی هستند.
          </p>
        </div>

        <div className="why-choose-us__grid" ref={gridRef}>
          {ADVANTAGES.map(item => (
            <AdvantageCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
