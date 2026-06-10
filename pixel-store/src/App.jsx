import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Inicio from './Paginas/inicio'
import Registro from './Paginas/registro' 
import Contacto from './Paginas/contacto'

function App() {
  return(
    <Router>
      <Routes>
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </Router>
  )
}

export default App
