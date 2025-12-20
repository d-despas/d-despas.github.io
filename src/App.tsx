import { Alert } from 'react-bootstrap'
import './App.css'
import { Route, Routes } from 'react-router'
import Layout from './Layout'

function App() {

  return <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Alert variant="success">Home</Alert>} />
      <Route path="test1" element={<Alert variant="success">Test1</Alert>} />
      <Route path="test2" element={<Alert variant="danger">Test2</Alert>} />
      <Route path="test3" element={<Alert variant="warning">Test3</Alert>} />
    </Route>
  </Routes>
}

export default App
