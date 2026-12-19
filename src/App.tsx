import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer'
import HomeHeader from './components/HomeHeader'
import PageHeader from './components/PageHeader'
import Landing from './pages/landing'
import NotFound from './pages/not-found'
import './App.css'
import './home.css'

const ProjectPage = lazy(() => import('./pages/project'))

function Header() {
  return useLocation().pathname === '/' ? <HomeHeader /> : <PageHeader />
}

function App() {
  return (
    <BrowserRouter>
      <Header />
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
