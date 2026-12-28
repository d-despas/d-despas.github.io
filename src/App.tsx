import { Navigate, Route, Routes } from 'react-router'
import Layout from './Layout'
import CurriculumVitae from './cv/CurriculumVitae'
import './App.css'

function App() {

  return <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Navigate to="/curriculum-vitae" replace />} />
      <Route path="curriculum-vitae" element={<CurriculumVitae />} />
    </Route>
  </Routes>
}

export default App
