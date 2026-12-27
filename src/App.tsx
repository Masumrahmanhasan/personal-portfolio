import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { BitDetail } from './pages/BitDetail'
import { Bits } from './pages/Bits'
import { Home } from './pages/Home'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <ScrollToTop />
        <a href="#main" className="sr-only z-[100] rounded-[10px] bg-yellow px-4 py-2 font-bold text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bits" element={<Bits />} />
            <Route path="/bits/:id" element={<BitDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </ToastProvider>
    </MotionConfig>
  )
}
