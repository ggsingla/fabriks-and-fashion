import Gallery from '@/components/Gallery'
import MasterLayout from '@/components/MasterLayout'

export const metadata = {
  title: 'Gallery | Fabriks & Fashion'
}

export default function GalleryPage() {
  return (
    <MasterLayout>
      <Gallery />
    </MasterLayout>
  )
} 