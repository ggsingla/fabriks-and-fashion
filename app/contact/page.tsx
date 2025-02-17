import ContactForm from '@/components/ContactUs'
import MasterLayout from '@/components/MasterLayout'

export const metadata = {
  title: 'Contact Us | Fabriks & Fashion'
}

export default function ContactPage() {
  return (
    <MasterLayout>
      <ContactForm />
    </MasterLayout>
  )
} 