import Image from 'next/image'
import Link from 'next/link'

export default function CTA() {
  return (
    <section aria-labelledby='cta-heading' className='bg-muted lg:grid lg:min-h-[32.5rem] lg:grid-cols-2'>
      <div className='relative aspect-4/3 lg:order-2 lg:aspect-auto'>
        <Image
          src='/product/gallery-01.webp'
          alt='Hands sewing gold beads and pearls onto black silk'
          fill
          sizes='(min-width: 64rem) 50vw, 100vw'
          className='object-cover'
        />
      </div>
      <div className='px-5 pb-16 pt-14 lg:self-center lg:px-10 lg:py-20'>
        <h2
          id='cta-heading'
          className='text-balance font-serif text-3xl font-medium leading-[1.2] tracking-tight text-foreground lg:text-[clamp(2.25rem,3.4vw,3.5rem)]'>
          Tell us what you have in mind
        </h2>
        <p className='mt-4 max-w-[32em] text-pretty font-sans font-light text-muted-foreground lg:mt-5 lg:text-lg'>
          Bring an idea, a photo or just an occasion. We will talk through the design, the fabric and the fit.
        </p>
        <Link
          href='/contact'
          className='mt-7 inline-block border border-foreground/55 px-6 py-3 font-serif text-[1.0625rem] text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background lg:mt-9'>
          Book a consultation
        </Link>
      </div>
    </section>
  )
}
