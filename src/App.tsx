import { Navigate, Route, Routes, useLocation } from 'react-router'
import Layout from './Layout'
import CurriculumVitae from './cv/CurriculumVitae'
import { langFromPath } from './routes/lang'
import { RootRedirect } from './routes/RootRedirect'
import { LangContext } from './i18n/i18n'
import './App.css'

/**
 * Flat route table with the /:lang prefix. The language context value is
 * derived from the current location on every render, so no separate provider
 * component or state is needed.
 */
function App() {
  const location = useLocation()
  const lang = langFromPath(location.pathname)
  return <LangContext.Provider value={lang}>
    <Routes>
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Navigate to="curriculum-vitae" replace />} />
        <Route path="curriculum-vitae" element={<CurriculumVitae />} />
      </Route>
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  </LangContext.Provider>
}

export default App
