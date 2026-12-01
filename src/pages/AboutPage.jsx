import PageHero from '../components/PageHero'
import AboutSection from '../sections/AboutSection'
import ReviewsSection from '../sections/ReviewsSection'
import WhyChooseUsSection from '../sections/WhyChooseUsSection'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A little kitchen with a lot of heart"
        description="We are a home bakery making thoughtful, small-batch desserts for the people and moments that matter."
      />
      <AboutSection />
      <WhyChooseUsSection />
      <ReviewsSection />
    </>
  )
}
