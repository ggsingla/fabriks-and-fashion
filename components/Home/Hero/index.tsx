import { getImageProps } from 'next/image'
import Link from 'next/link'
import { ArrowDownIcon } from '@phosphor-icons/react/dist/ssr'

const image = {
  alt: 'Model in a flowing floral dress',
  sizes: 'max(100vw, 150vh)',
  loading: 'eager',
  fetchPriority: 'high'
} as const

const Hero = () => {
  const { props: { srcSet: phone } } = getImageProps({ ...image, src: '/hero/hero-phone.jpeg', width: 1280, height: 927 })
  const { props: desktop } = getImageProps({ ...image, src: '/hero/hero-main.jpeg', width: 1280, height: 853 })

  return (
    <section className='relative isolate h-svh min-h-[35rem] bg-[#5b5347] text-background [clip-path:inset(0)]'>
      <picture>
        <source media='(max-width: 63.99rem)' srcSet={phone} sizes={image.sizes} />
        <img
          {...desktop}
          alt={image.alt}
          className='fixed inset-x-0 top-0 -z-10 h-svh min-h-[35rem] w-full object-cover object-[54%_0] motion-safe:animate-fade lg:object-top'
        />
      </picture>
      <div
        aria-hidden
        className='absolute inset-0 bg-[linear-gradient(0deg,rgb(20_15_12/.82),rgb(20_15_12/.45)_32%,transparent_58%),linear-gradient(180deg,rgb(20_15_12/.45),transparent_18%)] lg:bg-[linear-gradient(90deg,transparent_55%,rgb(20_15_12/.4)),linear-gradient(180deg,rgb(20_15_12/.5),transparent_22%),linear-gradient(0deg,rgb(20_15_12/.7),transparent_24%)]'
      />

      <div className='absolute inset-x-5 bottom-8 lg:inset-x-auto lg:bottom-auto lg:right-10 lg:top-[15%] lg:w-[27vw]'>
        <h1 className='font-serif text-[clamp(2.125rem,10.4vw,2.5rem)] leading-[1.1] tracking-[-0.015em] motion-safe:animate-rise motion-safe:[animation-delay:500ms] lg:text-[3.4vw]'>
          <span className='block whitespace-nowrap'>Made to measure,</span>
          <span className='block whitespace-nowrap'>made to be kept</span>
        </h1>
        <p className='mt-3.5 font-extralight text-balance text-base motion-safe:animate-rise motion-safe:[animation-delay:700ms] lg:text-[clamp(0.875rem,1.25vw,1.3125rem)] xl:whitespace-nowrap'>
          Bespoke, ethically made clothing since 2018
        </p>
        <Link
          href='/contact'
          className='mt-6 inline-block border border-background/65 px-6 py-3 font-serif text-[1.0625rem] transition-colors duration-300 hover:border-background hover:bg-background hover:text-foreground focus-visible:bg-background focus-visible:text-foreground motion-safe:animate-rise motion-safe:[animation-delay:900ms]'>
          Book a consultation
        </Link>
      </div>

      <a
        href='#about'
        aria-label='Scroll to About the house'
        className='absolute bottom-8 right-5 flex size-12 flex-col items-center justify-center gap-2 text-[0.9375rem] motion-safe:animate-fade motion-safe:[animation-delay:1200ms] lg:bottom-5 lg:left-1/2 lg:right-auto lg:h-auto lg:w-auto lg:-translate-x-1/2 lg:px-4 lg:py-2'>
        <span className='hidden lg:block'>Scroll</span>
        <ArrowDownIcon size={26} weight='light' className='motion-safe:animate-dip' aria-hidden />
      </a>
    </section>
  )
}

export default Hero
