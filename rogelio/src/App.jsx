import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'
import Navbar from './Navbar.jsx'
import Creador from './Creador.jsx'

function App() {
  const [isAuth, setIsAuth] = useState(false)

  return (
    <>
      {/* Mostrar Navbar SOLO si está autenticado */}
      {isAuth && <Navbar setIsAuth={setIsAuth} />}

      <Routes>
        <Route path="/" element={<Login setIsAuth={setIsAuth} />} />

        <Route path="/dashboard" element={isAuth ? <Dashboard /> : <Navigate to="/" />} />

        <Route path="/creador" element={<Creador />} />
      </Routes>
    </>
  )
}

export default App
