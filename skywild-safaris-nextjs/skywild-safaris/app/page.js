import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Destinations from './components/Destinations'
import Services from './components/Services'
import Packages from './components/Packages'
import Gallery from './components/Gallery'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Destinations />
        <Services />
        <Packages />
        <Gallery />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
