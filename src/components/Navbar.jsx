import { useNavigate, useLocation } from 'react-router-dom'

function Navbar({ modoOscuro, onToggleModo, usuario, onLogout }) {
  const navigate = useNavigate()
  const location = useLocation()

  const links = [
    { label: 'Inicio', path: '/' },
    { label: 'Agenda', path: '/' },
    { label: 'Clubes', path: '/' },
    { label: 'Atletas', path: '/atleta' },
    { label: '🎉 Fiesta Lobos', path: '/evento/lobos' },
  ]

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 40px', borderBottom: '1px solid var(--borde)',
      position: 'sticky', top: 0, zIndex: 200,
      background: 'var(--bg)', backdropFilter: 'blur(12px)'
    }}>
      <div onClick={() => navigate('/')} style={{
        fontFamily: "'Bebas Neue', sans-serif", fontSize: 26,
        letterSpacing: 2, color: '#C8F03C', cursor: 'pointer'
      }}>
        CANCHA<span style={{ color: 'var(--texto-primario)' }}>.</span>
      </div>

      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        {links.map(link => (
          <a key={link.label} href="#" onClick={e => { e.preventDefault(); navigate(link.path) }} style={{
            color: location.pathname === link.path && link.path !== '/' ? '#C8F03C' : 'var(--texto-secundario)',
            fontSize: 13, textDecoration: 'none',
            fontWeight: link.label.includes('Fiesta') ? 500 : 400
          }}>{link.label}</a>
        ))}

        <button onClick={onToggleModo} style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, cursor: 'pointer'
        }}>{modoOscuro ? '☀️' : '🌙'}</button>

        <div onClick={onLogout} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
          borderRadius: 100, padding: '6px 14px', cursor: 'pointer'
        }}>
          <span style={{ fontSize: 14 }}>
            {usuario?.rol === 'atleta' ? '🏃' : usuario?.rol === 'club' ? '🏟' : '👤'}
          </span>
          <span style={{ fontSize: 12, color: 'var(--texto-primario)', fontWeight: 500 }}>{usuario?.nombre}</span>
          <span style={{ fontSize: 10, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace" }}>salir</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar