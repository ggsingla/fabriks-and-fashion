import Image from 'next/image'
import Link from 'next/link'
import { getAllServices } from '@/lib/markdown'

const featured = [
  { slug: 'bespoke-pattern-design', position: 'object-[78%_50%]' },
  { slug: 'bespoke-tailoring', position: 'object-[72%_50%]' },
  { slug: 'custom-fabric-selection', position: 'object-[80%_50%]' },
  { slug: 'handcrafted-embellishments', position: 'object-[60%_50%]' },
]

const allLinkClass =
  'shrink-0 py-1 font-serif text-[1.0625rem] font-medium text-foreground underline decoration-accent decoration-1 underline-offset-[7px] transition-colors hover:text-accent-hover'

export default async function FeaturedServices() {
  const services = await getAllServices()

  return (
    <section aria-labelledby='services-heading' className='px-5 py-20 lg:px-10 lg:py-28'>
      <div className='mb-9 items-baseline-last justify-between gap-10 lg:mb-14 lg:flex'>
        <div>
          <p className='mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground'>
            Our services
          </p>
          <h2
            id='services-heading'
            className='text-balance font-serif text-3xl font-medium leading-[1.2] tracking-tight text-foreground lg:text-[clamp(2.25rem,3.4vw,3.5rem)]'>
            From first pattern to final stitch
          </h2>
          <p className='mt-4 max-w-[34em] text-pretty font-sans font-light text-muted-foreground lg:mt-5 lg:text-lg'>
            We help with every step of making a garment, from choosing the fabric to the last hand-sewn bead.
          </p>
        </div>
        <Link href='/services' className={`${allLinkClass} hidden lg:block`}>
          All services
        </Link>
      </div>

      <div className='grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:gap-6'>
        {featured.map(({ slug, position }) => {
          const service = services.find((s) => s.slug === slug)
          if (!service) return null
          return (
            <Link key={slug} href={`/services/${slug}`} className='group'>
              <div className='relative aspect-3/4 overflow-hidden bg-muted'>
                <Image
                  src={service.image}
                  alt={service.image_alt}
                  fill
                  sizes='(min-width: 64rem) 50vw, 100vw'
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none ${position}`}
                />
              </div>
              <h3 className='mt-3 font-serif text-lg font-medium leading-normal text-foreground underline decoration-accent decoration-1 underline-offset-[6px] transition-colors group-hover:text-accent-hover lg:mt-4 lg:text-[1.3125rem]'>
                {service.title}
              </h3>
            </Link>
          )
        })}
      </div>

      <Link href='/services' className={`${allLinkClass} mt-8 inline-block lg:hidden`}>
        All services
      </Link>
    </section>
  )
}
