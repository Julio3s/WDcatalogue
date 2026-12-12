import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { AboutPage, ContactPage, HomePage, MethodPage, PortfolioPage, ServicesPage } from './pages'

function PageFrame() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = document.querySelectorAll('.reveal')
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  return <><Navbar /><main className="route-main"><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/a-propos" element={<AboutPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/methode" element={<MethodPage />} />
    <Route path="/realisations" element={<PortfolioPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<HomePage />} />
  </Routes></main><Footer /></>
}

export default function App() {
  return <BrowserRouter><PageFrame /></BrowserRouter>
}
