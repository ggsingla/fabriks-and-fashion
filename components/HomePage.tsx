import CTA from '@/components/common/CTA'
import Features from '@/components/Features'
import Hero from '@/components/Home/Hero'
import FeaturedServices from '@/components/Home/Services/FeaturedServices'
import MasterLayout from '@/components/MasterLayout'
import AboutUs from '@/components/Home/AboutUs'
import Gallery from './Gallery'

const HomePage = () => {
  return (
    <MasterLayout overHero>
      <Hero />
      <AboutUs />
      <FeaturedServices />
      <Gallery />
      <Features />
      <CTA />
    </MasterLayout>
  )
}

export default HomePage 