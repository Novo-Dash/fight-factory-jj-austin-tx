import { useScrollDepth } from './hooks/useScrollDepth'
import { BookingProvider } from './nd'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/sections/Footer'
import {
  Hero,
  WhyBeginners,
  Programs,
  Coach,
  Process,
  Gallery,
  Testimonials,
  Facility,
  FAQ,
} from './components/sections'
import { Marquee } from './components/ui/Marquee'
// Natal 2026 (variation B, Pinheiros): layer + the letter to Santa. Remove both to restore.
import { NatalLayer } from './natal/NatalLayer'
import { NatalLetter } from './natal/Letter'
import { Badge } from './components/ui/Badge'
import { Button } from './components/ui/Button'
import './natal-page.css'

// the page's booking buttons are plain <button>s: the red Button variant and the header CTA
const NATAL_CTA = 'button[class*="bg-[#CC0000]"], header.fixed button'

export default function App() {
  useScrollDepth()

  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Programs />
        <WhyBeginners />
        <Process />
        <Gallery />
        <Testimonials />
        <Facility />
        <Coach />
        <NatalLetter
          variant="b"
          academy="Fight Factory Jiu-Jitsu"
          city="Austin"
          className="relative bg-white py-24"
          innerClassName="max-w-7xl mx-auto px-4 md:px-8"
          head={
            <>
              <Badge className="mb-4">Letters to Santa</Badge>
              <h2
                className="text-[#0A0A0A] mb-5"
                style={{
                  fontFamily: 'Anton, sans-serif',
                  fontSize: 'clamp(2rem, 4vw + 0.75rem, 3.5rem)',
                  letterSpacing: '0.01em',
                  lineHeight: '1.0',
                  textTransform: 'uppercase',
                }}
              >
                Dear Santa, this year I want to start jiu-jitsu
              </h2>
              <p className="text-[#555555]" style={{ lineHeight: '1.75', fontSize: '1rem' }}>
                Some wishes fit in a letter. This one fits on the mats in Austin.
              </p>
            </>
          }
          cta={
            <Button size="lg" variant="red" openModal>
              Book your free trial class →
            </Button>
          }
        />
        <FAQ />
      </main>
      <Footer />
      <NatalLayer variant="b" header="header.fixed" cta={NATAL_CTA} />
    </BookingProvider>
  )
}
