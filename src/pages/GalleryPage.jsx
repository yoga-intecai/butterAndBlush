import PageHero from '../components/PageHero'
import GallerySection from '../sections/GallerySection'

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our bakes, through our eyes"
        description="A little inspiration from our kitchen. Tap any picture to see it up close."
      />
      <GallerySection limit={null} showAllButton={false} />
    </>
  )
}
