const testimonials = [
  {
    id: 1,
    quote:
      'My wedding suit was made with great patience over three fittings. The fit is perfect, and every detail feels considered.',
    name: 'Amita Patel',
    position: 'Wedding client',
  },
  {
    id: 2,
    quote:
      'I arrived with a simple sketch and received a jacket I will wear for years. They listened carefully at every step.',
    name: 'Rajesh Sharma',
    position: 'Bespoke jacket client',
  },
  {
    id: 3,
    quote:
      'They guided me to a silk that is light, graceful and right for the season. Choosing the fabric was a pleasure in itself.',
    name: 'Neha Gupta',
    position: 'Custom fabric client',
  },
  {
    id: 4,
    quote:
      'The hand embroidery on my sherwani is beautiful. You can see the time and care in every inch of it.',
    name: 'Vikram Singh',
    position: 'Embroidery client',
  },
]

export default function ServiceTestimonials() {
  return (
    <>
      <div className='container xl:max-w-7xl mx-auto px-4 py-16 lg:px-8 lg:py-32'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16'>
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.id}>
              <p className='relative bg-muted font-medium leading-7 text-foreground pl-6 pr-10 py-6 md:p-10 mb-5'>
                <span className='absolute inline-block top-0 right-0 text-6xl mt-2 mr-4 text-orange-200 font-serif'>
                  “
                </span>{' '}
                <span className='absolute inline-block bottom-0 left-6 translate-y-1/2 rotate-45 w-4 h-4 bg-muted' />
                <span className='relative font-normal'>{testimonial.quote}</span>
              </p>
              <div className=' ml-2'>
                <p className='font-serif text-foreground font-semibold'>
                  {testimonial.name}
                </p>
                <p className='text-muted-foreground text-sm'>
                  {testimonial.position}
                </p>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </>
  )
}
