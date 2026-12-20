import { useEffect } from 'react'
import { CartProvider } from './lib/cart'
import { ScrollTrigger, startSmoothScroll } from './lib/gsap'
import Nav from './components/Nav'
import Story from './sections/Story'
import Formula from './sections/Formula'
import FewerPills from './sections/FewerPills'
import Marquee from './sections/Marquee'
import Ritual from './sections/Ritual'
import Swap from './sections/Swap'
import Testimonials from './sections/Testimonials'
import Product from './sections/Product'
import Faq from './sections/Faq'
import Cta from './sections/Cta'
import Footer from './sections/Footer'
import CartDrawer from './components/CartDrawer'

export default function App() {
  useEffect(() => {
    startSmoothScroll()
    // Pinned sections measure image sizes, so re-measure once fonts and images have loaded.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <CartProvider>
      <Nav />
      <main>
        <Story />
        <Formula />
        <FewerPills />
        <Marquee />
        <Ritual />
        <Swap />
        <Testimonials />
        <Product />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}
