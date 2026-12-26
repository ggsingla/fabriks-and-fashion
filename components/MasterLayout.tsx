import Footer from '@/components/common/Footer'
import HeroHeader from '@/components/common/HeroHeader'
import LogoBar from '@/components/common/LogoBar'
import NavBar from '@/components/common/NavBar'

interface Props {
  children: React.ReactNode
  hero?: React.ReactNode
}

const MasterLayout = ({ children, hero }: Props) => {
  return (
    <main className='bg-background text-foreground'>
      {hero ? (
        <>
          <HeroHeader />
          {hero}
        </>
      ) : (
        <LogoBar />
      )}
      <NavBar />
      {children}
      <Footer />
    </main>
  )
}

export default MasterLayout 