import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Inicio from './Paginas/inicio'

function App() {
  return(
    <Router>
      <Routes>
        <Route path="/inicio" element={<Inicio />} />
      </Routes>
    </Router>
  )
}

export default App
