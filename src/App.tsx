import { Alert } from 'react-bootstrap'
import './App.css'
import { Route, Routes } from 'react-router'
import Layout from './Layout'

function App() {

  return <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Alert variant="success">Home</Alert>} />
      <Route path="test1" element={<div className="timeline">
        <div className="name">John Doe</div>
        <div className="birth" title='01-01-1900'>1900</div>
        <div className="death" title='01-01-2000'>2000</div>
        <div className="event" title='01-01-1930' style={{ left: '30%' }}>
          <div className='eventDate'>1930</div>
        </div>
        <div className="event" title='01-01-1990' style={{ left: '90%' }}>
          <div className='eventDate'>1990</div>
        </div>
      </div>} />
      <Route path="test2" element={<Alert variant="danger">Test2</Alert>} />
      <Route path="test3" element={<Alert variant="warning">Test3</Alert>} />
    </Route>
  </Routes>
}

export default App
