import CTA from '@/components/common/CTA'
import Hero from '@/components/Home/Hero'
import FeaturedServices from '@/components/Home/Services/FeaturedServices'
import MasterLayout from '@/components/MasterLayout'
import AboutUs from '@/components/Home/AboutUs'
import HowItWorks from '@/components/Home/HowItWorks'
import Gallery from './Gallery'

const HomePage = () => {
  return (
    <MasterLayout hero={<Hero />}>
      <AboutUs />
      <FeaturedServices />
      <Gallery />
      <HowItWorks />
      <CTA />
    </MasterLayout>
  )
}

export default HomePage 