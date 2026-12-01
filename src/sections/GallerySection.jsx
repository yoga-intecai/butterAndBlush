import { ArrowRight } from 'lucide-react'
import ActionButton from '../components/ActionButton'
import GalleryGrid from '../components/GalleryGrid'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { galleryImages } from '../data/gallery'

export default function GallerySection({ limit = 8, showAllButton = true }) {
  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our gallery"
          title="A peek into our little oven"
          description="Real bakes, real celebrations and all the sweet details in between."
        />

        <div className="mt-12">
          <GalleryGrid images={galleryImages} limit={limit} />
        </div>

        {showAllButton ? (
          <Reveal className="mt-10 text-center">
            <ActionButton to="/gallery" variant="outline" icon={ArrowRight}>
              See the full gallery
            </ActionButton>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
