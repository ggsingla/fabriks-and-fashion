'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getAllServices } from '@/lib/markdown'
import { CaretDownIcon } from '@phosphor-icons/react'

export type Service = {
  title: string
  slug: string
  description: string
  image: string
  image_alt: string
  content: string
}

const linkClass = 'font-medium underline-offset-4 hover:underline'

const NavBar = ({ overHero = false }: { overHero?: boolean }) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [services, setServices] = useState<Service[]>([])
  const solid = !overHero || scrolled || mobileNavOpen

  useEffect(() => {
    const getServices = async () => {
      const services = await getAllServices()
      setServices(services)
    }
    getServices()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      id='page-header'
      className={`inset-x-0 top-0 z-50 font-serif transition-colors duration-300 ${overHero ? 'fixed motion-safe:animate-fade motion-safe:[animation-delay:1200ms]' : 'sticky'} ${solid ? 'bg-background text-foreground shadow-[0_1px_0_rgb(28_25_23/.1)]' : 'text-background'}`}>
      <div
        className={`flex items-center justify-between px-5 transition-[height] duration-300 motion-reduce:transition-none lg:px-10 ${solid ? 'h-16' : 'h-[4.25rem] lg:h-[5.25rem]'}`}>
        <Link href='/' className='relative text-[1.4375rem] font-medium leading-none lg:text-[1.75rem]'>
          Fabriks & Fashion
          {overHero && (
            <span
              className={`absolute left-0.5 top-full mt-1.5 text-[0.6875rem] font-normal tracking-wide transition-opacity duration-300 ${solid ? 'opacity-0' : ''}`}>
              Established 2018
            </span>
          )}
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-8 min-[75rem]:flex'>
          <Link href='/about-us' className={linkClass}>About Us</Link>
          <Link href='/our-ethics' className={linkClass}>Our Ethics</Link>
          <div className='group relative'>
            <Link href='/services' className={`${linkClass} inline-flex items-center gap-1`}>
              Services
              <CaretDownIcon className='transition-transform duration-200 group-hover:rotate-180' size={14} />
            </Link>
            <div className='invisible absolute left-1/2 top-full -translate-x-1/2 pt-5 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100'>
              <div className='flex w-max flex-col gap-3 bg-background p-5 font-sans text-sm font-medium text-foreground shadow-xl ring-1 ring-black/5'>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className='capitalize underline-offset-4 hover:underline'>
                    {service.title}
                  </Link>
                ))}
                <Link href='/services' className='mt-1 border-t border-foreground/15 pt-3 underline-offset-4 hover:underline'>
                  All Services
                </Link>
              </div>
            </div>
          </div>
          <Link href='/contact' className={linkClass}>Contact Us</Link>
        </nav>

        <button
          type='button'
          aria-expanded={mobileNavOpen}
          aria-controls='mobile-menu'
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className='-mr-3 cursor-pointer p-3 font-medium min-[75rem]:hidden'>
          {mobileNavOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id='mobile-menu'
        aria-label='Mobile'
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setMobileNavOpen(false)
        }}
        className={`max-h-[calc(100svh-4rem)] flex-col gap-5 overflow-y-auto border-t border-foreground/10 px-5 pb-8 pt-6 text-lg lg:px-10 min-[75rem]:hidden ${mobileNavOpen ? 'flex' : 'hidden'}`}>
        <Link href='/about-us'>About Us</Link>
        <Link href='/our-ethics'>Our Ethics</Link>
        <Link href='/services'>Services</Link>
        <div className='flex flex-col gap-4 pl-4 font-sans text-base text-muted-foreground'>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className='capitalize'>
              {service.title}
            </Link>
          ))}
        </div>
        <Link href='/contact'>Contact Us</Link>
      </nav>
    </header>
  )
}

export default NavBar
