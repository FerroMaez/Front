import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from '../shared/WhatsAppFloat'
import ChristmasCanvas from '../christmas/ChristmasCanvas'

export default function PageWrapper() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-base)' }}>
      <div className="christmas-banner">
        {"🎄 ¡Feliz Navidad y Próspero Año Nuevo! ❄️ MANHID les desea lo mejor 🎅"}
      </div>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ChristmasCanvas />
    </div>
  )
}
