import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer'
import Shelves from './components/Shelves'
import Landing from './pages/landing'
import NotFound from './pages/not-found'
import './App.css'

const ProjectPage = lazy(() => import('./pages/project'))

function Backdrop() {
  return useLocation().pathname === '/' ? null : <Shelves />
}

function App() {
  return (
    <BrowserRouter>
      <Backdrop />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route index element={<Landing />} />
            <Route path="projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
