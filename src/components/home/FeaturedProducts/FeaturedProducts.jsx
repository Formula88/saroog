import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FEATURED_PRODUCTS } from '../../../constants/data'
import ProductCard from '../../common/ProductCard/ProductCard'
import Button from '../../common/Button/Button'
import './FeaturedProducts.scss'

gsap.registerPlugin(ScrollTrigger)

export default function FeaturedProducts() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.product-card')
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
          opacity: 0,
          y: 50,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="featured-products section-wrapper" id="products" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-header__tag">
            <span className="material-symbols-outlined">inventory_2</span>
            <span>محصولات شاخص و استاندارد</span>
          </div>
          <h2 className="section-header__title">
            سبد چسب‌های ساختمانی <span>ساروج استپادا</span>
          </h2>
          <p className="section-header__desc">
            فرمولاسیون اختصاصی متناسب با کاربردهای ساختمانی، از کاشی‌کاری عمومی تا نصب اسلب‌های غول‌پیکر و عایق‌بندی فضاهای مرطوب.
          </p>
        </div>

        <div className="featured-products__grid" ref={gridRef}>
          {FEATURED_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="featured-products__bottom-cta">
          <Button
            variant="secondary"
            size="md"
            icon="format_list_bulleted"
            href="#contact"
          >
            دانلود بروشور و کاتالوگ فنی (PDF)
          </Button>
        </div>
      </div>
    </section>
  )
}
