import PageHero from '../components/PageHero'
import ContactSection from '../sections/ContactSection'

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's make something delicious"
        description="Orders, questions or custom ideas — send us a note or chat with us on WhatsApp."
      />
      <ContactSection />
    </>
  )
}
