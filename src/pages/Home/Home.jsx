import Hero from '../../components/home/Hero/Hero'
import Intro from '../../components/home/Intro/Intro'
import FeaturedProducts from '../../components/home/FeaturedProducts/FeaturedProducts'
import WhyChooseUs from '../../components/home/WhyChooseUs/WhyChooseUs'
import CtaSection from '../../components/home/CtaSection/CtaSection'
import './Home.scss'

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Intro />
      <FeaturedProducts />
      <WhyChooseUs />
      <CtaSection />
    </div>
  )
}
