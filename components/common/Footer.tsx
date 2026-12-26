import Link from 'next/link'

const pages = [
  { name: 'About us', href: '/about-us' },
  { name: 'Our ethics', href: '/our-ethics' },
  { name: 'Services', href: '/services' },
  { name: 'Contact us', href: '/contact' },
]

const linkClass =
  'inline-block py-1.5 decoration-accent decoration-1 underline-offset-[6px] hover:text-background hover:underline focus-visible:text-background focus-visible:underline'

export default function Footer() {
  return (
    <footer id='page-footer' className='bg-foreground px-5 pb-8 pt-16 text-center text-background lg:px-10 lg:pb-10 lg:pt-24'>
      <p className='font-serif text-[2.125rem] font-medium leading-[1.2] tracking-tight lg:text-5xl'>Fabriks & Fashion</p>
      <p className='mt-3 text-balance font-sans font-light text-background/80'>Made-to-measure clothing since 2018.</p>

      <nav
        aria-label='Footer'
        className='mt-8 grid grid-cols-[auto_auto] justify-center gap-x-10 gap-y-1 font-serif text-lg sm:flex lg:mt-10 lg:gap-x-11'>
        {pages.map(({ name, href }) => (
          <Link key={href} href={href} className={linkClass}>
            {name}
          </Link>
        ))}
      </nav>

      <div className='mt-12 flex flex-col items-center gap-1 font-sans text-sm font-light text-background/70 lg:mt-20 lg:flex-row lg:justify-between'>
        <p>© {new Date().getFullYear()} Fabriks & Fashion</p>
        <div className='flex gap-6'>
          <Link href='/terms-of-service' className={linkClass}>
            Terms of service
          </Link>
          <Link href='/privacy-policy' className={linkClass}>
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
