import Footer from '@/components/common/Footer'
import NavBar from '@/components/common/NavBar'

interface Props {
  children: React.ReactNode
  overHero?: boolean
}

const MasterLayout = ({ children, overHero }: Props) => {
  return (
    <main className='bg-background text-foreground'>
      <NavBar overHero={overHero} />
      {children}
      <Footer />
    </main>
  )
}

export default MasterLayout 