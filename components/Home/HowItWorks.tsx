const steps = [
  { title: 'Consultation', text: 'We talk about what you need and where you will wear it.' },
  { title: 'Pattern and fabric', text: 'We draw a pattern to your measurements and choose the fabric with you.' },
  { title: 'Fitting', text: 'You try it on, and we adjust it until it sits right.' },
  { title: 'Finishing', text: 'We finish it by hand, press it and pack it for you.' },
]

export default function HowItWorks() {
  return (
    <section aria-labelledby='how-it-works-heading' className='px-5 py-20 lg:px-10 lg:py-28'>
      <p className='mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground'>
        How it works
      </p>
      <h2
        id='how-it-works-heading'
        className='text-balance font-serif text-3xl font-medium leading-[1.2] tracking-tight text-foreground lg:text-[clamp(2.25rem,3.4vw,3.5rem)]'>
        How a piece is made
      </h2>

      <ol className='mt-8 grid gap-7 lg:mt-14 lg:grid-cols-4 lg:gap-6'>
        {steps.map(({ title, text }, i) => (
          <li
            key={title}
            className='grid grid-cols-[2.75rem_1fr] lg:block lg:border-t lg:border-foreground/15 lg:pt-5'>
            <span aria-hidden className='font-serif text-3xl leading-none text-accent lining-nums lg:mb-7 lg:block lg:text-[2.75rem]'>
              {i + 1}
            </span>
            <div>
              <h3 className='font-serif text-xl font-medium leading-snug text-foreground lg:text-[1.4375rem]'>{title}</h3>
              <p className='mt-1.5 max-w-[22em] text-pretty font-sans font-light text-muted-foreground'>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
