import { useState } from 'react'

function Login({ onLogin }) {
  const [modo, setModo] = useState('login')
  const [rol, setRol] = useState('espectador')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nombre, setNombre] = useState('')

  const roles = [
    { id: 'espectador', icon: '👤', label: 'Espectador', desc: 'Seguí eventos y clubes' },
    { id: 'atleta', icon: '🏃', label: 'Atleta', desc: 'Registrá tus resultados' },
    { id: 'club', icon: '🏟', label: 'Club', desc: 'Gestioná tu club' },
  ]

  const handleSubmit = () => {
    if (!email) return
    onLogin({ nombre: nombre || email.split('@')[0], email, rol })
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--bg)', padding: 20
    }}>
      <div style={{
        width: '100%', maxWidth: 440,
        background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
        borderRadius: 20, padding: 40
      }}>

        {/* LOGO */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: '#C8F03C', letterSpacing: 2 }}>
            CANCHA<span style={{ color: 'var(--texto-primario)' }}>.</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace", marginTop: 4 }}>
            {modo === 'login' ? 'BIENVENIDO DE VUELTA' : 'CREÁ TU CUENTA'}
          </div>
        </div>

        {/* TABS LOGIN / REGISTRO */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          background: 'var(--bg)', borderRadius: 10, padding: 4, marginBottom: 28
        }}>
          {['login', 'registro'].map(m => (
            <button key={m} onClick={() => setModo(m)} style={{
              padding: '10px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: modo === m ? '#C8F03C' : 'none',
              color: modo === m ? '#0D0D0D' : 'var(--texto-secundario)',
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
              textTransform: 'capitalize'
            }}>{m === 'login' ? 'Iniciar sesión' : 'Registrarse'}</button>
          ))}
        </div>

        {/* SELECTOR DE ROL (solo en registro) */}
        {modo === 'registro' && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--texto-secundario)', letterSpacing: 1, marginBottom: 12 }}>SOY UN...</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {roles.map(r => (
                <div key={r.id} onClick={() => setRol(r.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '12px 16px', borderRadius: 10, cursor: 'pointer',
                  background: 'var(--bg)',
                  border: `1px solid ${rol === r.id ? '#C8F03C' : 'var(--borde)'}`,
                  transition: 'border-color .15s'
                }}>
                  <span style={{ fontSize: 22 }}>{r.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--texto-primario)' }}>{r.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--texto-secundario)' }}>{r.desc}</div>
                  </div>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%',
                    border: `1px solid ${rol === r.id ? '#C8F03C' : 'var(--borde)'}`,
                    background: rol === r.id ? '#C8F03C' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: '#0D0D0D'
                  }}>{rol === r.id ? '✓' : ''}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CAMPOS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
          {modo === 'registro' && (
            <input
              value={nombre} onChange={e => setNombre(e.target.value)}
              placeholder="Tu nombre"
              style={{
                background: 'var(--bg)', border: '1px solid var(--borde)',
                borderRadius: 10, padding: '12px 16px', color: 'var(--texto-primario)',
                fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none'
              }}
            />
          )}
          <input
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Email" type="email"
            style={{
              background: 'var(--bg)', border: '1px solid var(--borde)',
              borderRadius: 10, padding: '12px 16px', color: 'var(--texto-primario)',
              fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none'
            }}
          />
          <input
            value={password} onChange={e => setPassword(e.target.value)}
            placeholder="Contraseña" type="password"
            style={{
              background: 'var(--bg)', border: '1px solid var(--borde)',
              borderRadius: 10, padding: '12px 16px', color: 'var(--texto-primario)',
              fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none'
            }}
          />
        </div>

        <button onClick={handleSubmit} style={{
          width: '100%', padding: 14, borderRadius: 10, border: 'none',
          background: '#C8F03C', color: '#0D0D0D',
          fontSize: 14, fontWeight: 500, cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif"
        }}>
          {modo === 'login' ? 'Entrar →' : 'Crear cuenta →'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <span style={{ fontSize: 12, color: 'var(--texto-secundario)', cursor: 'pointer' }}
            onClick={() => setModo(modo === 'login' ? 'registro' : 'login')}>
            {modo === 'login' ? '¿No tenés cuenta? Registrate' : '¿Ya tenés cuenta? Iniciá sesión'}
          </span>
        </div>

      </div>
    </div>
  )
}

export default Login