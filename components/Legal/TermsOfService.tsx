import React from 'react'

const TermsOfService = () => {
  return (
    <>
      <div className='text-center my-6 prose mx-auto px-4 lg:px-0'>
        <p className='uppercase text-sm'>Legal terms of service</p>
        <h1 className='font-serif text-5xl font-bold'>Terms of Service</h1>
      </div>
      <div className='my-16 prose prose-indigo mx-auto px-6 lg:px-0'>
        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Introduction</h2>
          <p className='text-stone-500 text-base'>
            These terms set out how Fabriks & Fashion works with its clients.
            They apply when you use our website, book a consultation or
            commission a piece from us. Please read them before you place an
            order.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Consultations:</h2>
          <ul className='text-stone-500 text-base'>
            <li>
              Every commission begins with a consultation. We talk through the
              occasion, the fabric, the cut and your budget. A consultation does
              not commit you to an order. If you need to change or cancel your
              appointment, please tell us as early as you can.
            </li>
          </ul>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Measurements and Fittings:</h2>
          <p className='text-stone-500 text-base'>
            Each piece is cut to your own measurements and refined at your
            fittings. Please attend the fittings we arrange together, and tell
            us if your measurements change while the work is under way. A missed
            fitting may delay your piece.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Orders and Deposits:</h2>
          <p className='text-stone-500 text-base'>
            The design, fabric, price, deposit and payment dates are agreed in
            writing before work begins. We start once you have approved these
            details and paid the deposit. If you ask for changes later, we will
            confirm any effect on the price or the date before we go ahead.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Alterations:</h2>
          <p className='text-stone-500 text-base'>
            If a finished piece does not match the agreed design or
            measurements, please let us know soon after you receive it and we
            will put it right. Changes of style, or changes needed because your
            measurements are different, are quoted separately.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Delivery:</h2>
          <p className='text-stone-500 text-base'>
            We agree an expected completion date with you in writing before work
            begins. Work by hand can take longer than planned, and we will tell
            you promptly if the date moves. You may collect your piece or have
            it delivered. Any delivery cost is agreed in advance.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Cancellations and Refunds:</h2>
          <p className='text-stone-500 text-base'>
            You may cancel an order at any time by writing to us at
            hello@fabriksandfashion.example. Because each piece is made for one
            person, we may keep the cost of fabric already bought or cut and of
            work already done. We will refund anything you have paid beyond
            that. Once a piece is finished, we cannot refund it for a change of
            mind. Nothing here affects your rights under the law if a piece is
            faulty.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Designs and Copyright:</h2>
          <p className='text-stone-500 text-base'>
            The finished piece is yours to keep and wear. Our sketches, patterns
            and original designs, and the words and images on this website,
            remain the property of Fabriks & Fashion. Please do not copy them or
            use them commercially without our written permission.
          </p>
        </div>

        <div className='space-y-2 mb-6'>
          <h2 className='font-bold text-xl'>Contact Us</h2>
          <p className='text-stone-500 text-base'>
            If you have any questions about these terms or about an order,
            please contact us at hello@fabriksandfashion.example.
          </p>
        </div>
      </div>
    </>
  )
}

export default TermsOfService
