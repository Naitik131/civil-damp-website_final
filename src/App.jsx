import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTopButton from './components/ScrollToTopButton'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import Academics from './pages/Academics'
import CourseReviewPage from './pages/CourseReviewPage'
import Opportunities from './pages/Opportunities'
import ExperienceBlogPage from './pages/ExperienceBlogPage'
import Team from './pages/Team'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <ErrorBoundary
            fallbackTitle="This page could not be displayed"
            fallbackMessage="An unexpected issue occurred while rendering this page. You can try refreshing or returning to the homepage."
            returnUrl="/"
            returnLabel="Return to Home"
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/academics/review/:id" element={<CourseReviewPage />} />
              <Route path="/opportunities" element={<Opportunities />} />
              <Route path="/opportunities/blog/:id" element={<ExperienceBlogPage />} />
              <Route path="/team" element={<Team />} />
              {/* Legacy route redirects */}
              <Route path="/blogs/:id" element={<Navigate to="/opportunities?tab=0" replace />} />
              <Route path="/blogs" element={<Navigate to="/opportunities?tab=0" replace />} />
              <Route path="/experience" element={<Navigate to="/opportunities?tab=0" replace />} />
              <Route path="/research-booklet" element={<Navigate to="/opportunities?tab=1" replace />} />
              {/* Catch-all 404 */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </BrowserRouter>
  )
}

export default App
