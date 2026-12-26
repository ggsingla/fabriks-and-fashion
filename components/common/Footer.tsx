import Image from 'next/image'
import Link from 'next/link'

const pages = [
  { name: 'About us', href: '/about-us' },
  { name: 'Our ethics', href: '/our-ethics' },
  { name: 'Services', href: '/services' },
  { name: 'Contact us', href: '/contact' },
]

const linkClass =
  'inline-block py-2.5 lg:py-1.5 decoration-accent decoration-1 underline-offset-[6px] hover:text-background hover:underline focus-visible:text-background focus-visible:underline'

export default function Footer() {
  return (
    <footer id='page-footer' className='bg-foreground px-5 pb-3 pt-10 text-center text-background lg:px-10 lg:pb-10 lg:pt-20'>
      <p className='font-serif text-[1.75rem] font-medium leading-[1.2] tracking-tight lg:text-5xl'>Fabriks & Fashion</p>
      <p className='mt-1 font-sans text-[0.9375rem] font-light text-background/80 lg:mt-3 lg:text-base'>Made-to-measure clothing since 2018.</p>
      <Image src='/ornament.svg' alt='' width={500} height={68} className='mx-auto mt-4 h-auto w-56 lg:mt-7 lg:w-80' />

      <nav
        aria-label='Footer'
        className='mx-auto mt-2 flex max-w-xs justify-between font-serif text-sm min-[23rem]:text-[0.9375rem] lg:mt-6 lg:max-w-none lg:justify-center lg:gap-11 lg:text-lg'>
        {pages.map(({ name, href }) => (
          <Link key={href} href={href} className={linkClass}>
            {name}
          </Link>
        ))}
      </nav>

      <div className='flex items-center justify-center gap-5 font-sans text-[0.8125rem] font-light text-background/70 lg:mt-16 lg:justify-between lg:text-sm'>
        <p>
          © {new Date().getFullYear()}
          <span className='hidden lg:inline'> Fabriks & Fashion</span>
        </p>
        <div className='flex gap-5 lg:gap-6'>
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
