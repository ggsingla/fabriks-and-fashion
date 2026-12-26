import Image from 'next/image'

const captionClass = 'mt-3 font-serif text-lg font-medium leading-snug text-foreground lg:mt-4 lg:text-[1.3125rem]'

const smallPieces = [
  { name: 'Ivory wool coat', src: '/product/gallery-05.webp', alt: 'Woman in a long ivory coat on a city street', position: 'object-[48%_50%]' },
  { name: 'Grey satin gown', src: '/product/gallery-04.webp', alt: 'Woman in a grey gown with a pleated skirt under stone arches', position: '' },
]

export default function Gallery() {
  return (
    <section id='gallery' aria-labelledby='gallery-heading' className='px-5 py-20 lg:px-10 lg:py-28'>
      <div className='grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:grid-rows-[1fr_auto] lg:gap-x-6 lg:gap-y-0'>
        <div className='col-span-2 mb-2 lg:col-start-3 lg:row-start-1 lg:mb-0 lg:pb-16'>
          <p className='mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground'>
            Our collection
          </p>
          <h2
            id='gallery-heading'
            className='text-balance font-serif text-3xl font-medium leading-[1.2] tracking-tight text-foreground lg:text-[clamp(2.25rem,3.4vw,3.5rem)]'>
            A few pieces we have made
          </h2>
          <p className='mt-4 max-w-[30em] text-pretty font-sans font-light text-muted-foreground lg:mt-5 lg:text-lg'>
            Each one was designed for one person and cut to their measurements.
          </p>
        </div>

        <figure className='col-span-2 flex flex-col lg:col-start-1 lg:row-span-2 lg:row-start-1'>
          <div className='relative aspect-square overflow-hidden bg-muted lg:aspect-auto lg:flex-1'>
            <Image
              src='/product/gallery-06.webp'
              alt='Woman holding out the wide skirt of a navy evening gown'
              fill
              sizes='(min-width: 64rem) 50vw, 100vw'
              className='object-cover'
            />
          </div>
          <figcaption className={captionClass}>Navy evening gown</figcaption>
        </figure>

        {smallPieces.map(({ name, src, alt, position }) => (
          <figure key={name} className='lg:row-start-2'>
            <div className='relative aspect-3/4 overflow-hidden bg-muted'>
              <Image src={src} alt={alt} fill sizes='(min-width: 64rem) 34vw, 67vw' className={`object-cover ${position}`} />
            </div>
            <figcaption className={captionClass}>{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
