import AboutSection from '../sections/AboutSection'
import BestSellersSection from '../sections/BestSellersSection'
import CategoriesSection from '../sections/CategoriesSection'
import ContactSection from '../sections/ContactSection'
import GallerySection from '../sections/GallerySection'
import HeroSection from '../sections/HeroSection'
import ReviewsSection from '../sections/ReviewsSection'
import WhyChooseUsSection from '../sections/WhyChooseUsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <BestSellersSection />
      <CategoriesSection />
      <WhyChooseUsSection />
      <GallerySection />
      <ReviewsSection />
      <ContactSection />
    </>
  )
}
