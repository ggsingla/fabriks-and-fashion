import Link from 'next/link'

export default function AboutUs() {
  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='container xl:max-w-7xl mx-auto px-4 py-20 lg:px-8 lg:py-28'>
      <div className='flex flex-col items-center text-center max-w-3xl mx-auto'>
        <p
          className='font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4'>
          About the house
        </p>
        <h2
          id='about-heading'
          className='font-serif text-3xl font-medium tracking-tight text-foreground md:text-4xl'>
          Every piece starts with you
        </h2>
        <div
          className='w-12 h-px bg-stone-300/80 my-5'
          aria-hidden
        />
        <p className='font-sans text-[15px] md:text-base leading-relaxed font-light text-pretty text-muted-foreground'>
          We design and make bespoke clothing around your own style, from the first consultation to the final fitting. Our artisans work by hand with time-honored techniques and sustainable fabrics.
        </p>
        <Link
          href='/about-us'
          className='mt-6 py-1 font-serif text-[1.0625rem] font-medium text-foreground underline decoration-accent decoration-1 underline-offset-[7px] transition-colors hover:text-accent-hover'>
          More about us
        </Link>
      </div>
    </section>
  )
}
