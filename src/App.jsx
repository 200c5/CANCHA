import { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Ticker from './components/Ticker'
import HeroNoticia from './components/HeroNoticia'
import NoticiasGrid from './components/NoticiasGrid'
import Agenda from './components/Agenda'
import Clubes from './components/Clubes'
import Sidebar from './components/Sidebar'
import PublicidadBanner from './components/PublicidadBanner'
import Resultados from './components/Resultados'
import PerfilAtleta from './components/PerfilAtleta'
import Login from './components/Login'
import EventoLobos from './components/EventoLobos'
import './App.css'

function Home({ usuario }) {
  return (
    <div className="main-layout">
      <div className="feed-col">
        <HeroNoticia />
        <Resultados />
        <NoticiasGrid />
        <PublicidadBanner />
        <Agenda />
        <Clubes />
      </div>
      <Sidebar abierto={false} onCerrar={() => {}} usuario={usuario} />
    </div>
  )
}

function App() {
  const [modoOscuro, setModoOscuro] = useState(true)
  const [usuario, setUsuario] = useState(null)

  return (
    <div className={`app ${modoOscuro ? 'modo-oscuro' : 'modo-claro'}`}>
      {!usuario ? (
        <Login onLogin={setUsuario} />
      ) : (
        <>
          <Navbar
            modoOscuro={modoOscuro}
            onToggleModo={() => setModoOscuro(!modoOscuro)}
            usuario={usuario}
            onLogout={() => setUsuario(null)}
          />
          <Ticker />
          <Routes>
            <Route path="/" element={<Home usuario={usuario} />} />
            <Route path="/atleta" element={<PerfilAtleta usuario={usuario} />} />
            <Route path="/evento/lobos" element={<EventoLobos usuario={usuario} />} />
          </Routes>
        </>
      )}
    </div>
  )
}

export default App