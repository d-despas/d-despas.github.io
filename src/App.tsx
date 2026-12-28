import { Route, Routes } from 'react-router'
import Layout from './Layout'
import CurriculumVitae from './cv/CurriculumVitae'
import './App.css'

function App() {

  return <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={
        <div className="m-3">
          <h1>Bienvenue</h1>
          <p>Site en construction — Pour l'instant, seule la page CV est disponible.</p>
        </div>
      } />
      <Route path="curriculum-vitae" element={<CurriculumVitae />} />
    </Route>
  </Routes>
}

export default App
