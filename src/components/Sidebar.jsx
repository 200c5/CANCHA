import { useState } from 'react'

const redesClubs = [
  { icon: '📷', nombre: 'PDERC', handle: '@pderugby', seguidores: '2.1K' },
  { icon: '📷', nombre: 'Hockey Maldonado', handle: '@hockeymaldonado', seguidores: '1.4K' },
  { icon: '📷', nombre: 'Club Ariel', handle: '@clubarieloficial', seguidores: '3.2K' },
  { icon: '📘', nombre: 'Club de Tenis PDE', handle: 'Club de Tenis PDE', seguidores: '890' },
  { icon: '📷', nombre: 'Club Náutico', handle: '@nautico.pde', seguidores: '760' },
]

function Sidebar({ abierto, onCerrar }) {
  const [email, setEmail] = useState('')
  const [suscripto, setSuscripto] = useState(false)
  const [logueado, setLogueado] = useState(false)
  const [deportesSel, setDeportesSel] = useState(['Rugby', 'Fútbol'])
  const [clubesSel, setClubesSel] = useState(['PDERC', 'Club Ariel'])

  const deportes = ['Rugby', 'Tenis', 'Fútbol', 'Hockey', 'Natación']
  const clubes = ['PDERC', 'Club de Tenis PDE', 'Hockey Maldonado', 'Club Ariel']

  const toggleDeporte = (d) => setDeportesSel(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])
  const toggleClub = (c) => setClubesSel(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])

  return (
    <>
      {/* SIDEBAR */}
      <div style={{ position: 'sticky', top: 57, height: 'calc(100vh - 57px)', overflowY: 'auto' }}>

        {/* PERFIL */}
        <div style={{ padding: 24, borderBottom: '1px solid #222' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, marginBottom: 16 }}>MI PERFIL</div>
          {!logueado ? (
            <div style={{ background: '#242424', border: '1px solid #333', borderRadius: 12, padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>👤</div>
              <p style={{ fontSize: 12, color: '#888', marginBottom: 14, lineHeight: 1.5 }}>Creá tu perfil para seguir tus clubes favoritos.</p>
              <button onClick={() => setLogueado(true)} style={{
                width: '100%', padding: 10, borderRadius: 8, border: 'none',
                background: '#C8F03C', color: '#0D0D0D', fontSize: 12,
                fontWeight: 500, cursor: 'pointer', marginBottom: 8
              }}>Crear perfil gratis</button>
              <button onClick={() => setLogueado(true)} style={{
                width: '100%', padding: 10, borderRadius: 8,
                background: 'none', color: '#F5F4F0', border: '1px solid #333',
                fontSize: 12, cursor: 'pointer'
              }}>Ya tengo cuenta</button>
            </div>
          ) : (
            <div style={{ background: '#242424', border: '1px solid #333', borderRadius: 12, padding: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,#C8F03C,#3B8BD4)', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>⚽</div>
              <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 2 }}>Martín G.</div>
              <div style={{ fontSize: 11, color: '#888', fontFamily: "'DM Mono', monospace", marginBottom: 16 }}>SUSCRIPTOR · DESDE JUN 2025</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#555', marginBottom: 8 }}>MIS DEPORTES</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                {deportes.map(d => (
                  <span key={d} onClick={() => toggleDeporte(d)} style={{
                    padding: '4px 10px', borderRadius: 100, fontSize: 10,
                    fontFamily: "'DM Mono', monospace", cursor: 'pointer',
                    background: '#1a1a1a',
                    border: `1px solid ${deportesSel.includes(d) ? '#C8F03C' : '#333'}`,
                    color: deportesSel.includes(d) ? '#C8F03C' : '#888'
                  }}>{d}</span>
                ))}
              </div>
              <button style={{ width: '100%', padding: 10, borderRadius: 8, border: 'none', background: '#C8F03C', color: '#0D0D0D', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>Ver mi agenda →</button>
            </div>
          )}
        </div>

        {/* CLUBES FAVORITOS */}
        {logueado && clubesSel.length > 0 && (
          <div style={{ padding: 24, borderBottom: '1px solid #222' }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, marginBottom: 16 }}>MIS CLUBES</div>
            {clubesSel.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid #1a1a1a' }}>
                <div style={{ fontSize: 20 }}>🏆</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{c}</div>
                </div>
                <span style={{ background: '#C8F03C', color: '#0D0D0D', fontSize: 9, fontFamily: "'DM Mono', monospace", padding: '2px 7px', borderRadius: 100 }}>FAV</span>
              </div>
            ))}
          </div>
        )}

        {/* REDES SOCIALES */}
        <div style={{ padding: 24, borderBottom: '1px solid #222' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, marginBottom: 16 }}>REDES DE CLUBES</div>
          {redesClubs.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid #1a1a1a', cursor: 'pointer' }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: '#242424', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{r.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{r.nombre}</div>
                <div style={{ fontSize: 10, color: '#888', fontFamily: "'DM Mono', monospace" }}>{r.handle}</div>
              </div>
              <div style={{ fontSize: 10, color: '#888', fontFamily: "'DM Mono', monospace" }}>{r.seguidores}</div>
            </div>
          ))}
        </div>

        {/* SPONSOR */}
        <div style={{ padding: 24, borderBottom: '1px solid #222' }}>
          <div style={{ background: '#242424', border: '1px solid #333', borderRadius: 12, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: '#444', letterSpacing: 1.5, marginBottom: 12 }}>SPONSOR OFICIAL</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: '#C8F03C', marginBottom: 8 }}>Mercado Pago</div>
            <div style={{ fontSize: 12, color: '#888', lineHeight: 1.5, marginBottom: 14 }}>Pagá la cuota del club sin ir al banco.</div>
            <button style={{ width: '100%', padding: 10, borderRadius: 8, border: 'none', background: '#C8F03C', color: '#0D0D0D', fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>Conocé más →</button>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div style={{ padding: 24 }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, marginBottom: 12 }}>NEWSLETTER</div>
          <div style={{ fontSize: 12, color: '#888', lineHeight: 1.55, marginBottom: 14 }}>La agenda del fin de semana en tu correo. Cada viernes, sin spam.</div>
          <input
            type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Tu email"
            style={{ width: '100%', background: '#1A1A1A', border: '1px solid #333', borderRadius: 8, padding: '10px 14px', color: '#F5F4F0', fontSize: 12, outline: 'none', marginBottom: 8 }}
          />
          <button onClick={() => setSuscripto(true)} style={{
            width: '100%', padding: 10, borderRadius: 8, border: 'none',
            background: suscripto ? '#333' : '#C8F03C',
            color: suscripto ? '#C8F03C' : '#0D0D0D',
            fontSize: 12, fontWeight: 500, cursor: 'pointer'
          }}>{suscripto ? '¡Nos vemos el viernes! ✦' : 'Suscribirme →'}</button>
        </div>

      </div>

      {/* MODAL PERFIL */}
      {abierto && (
        <div onClick={onCerrar} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)',
          backdropFilter: 'blur(8px)', zIndex: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: '#1A1A1A', border: '1px solid #333',
            borderRadius: 20, padding: 36, width: '100%', maxWidth: 480
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28 }}>MI PERFIL</div>
              <button onClick={onCerrar} style={{ background: 'none', border: 'none', color: '#888', fontSize: 20, cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#C8F03C,#3B8BD4)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>⚽</div>
            <div style={{ fontSize: 18, fontWeight: 500, textAlign: 'center', marginBottom: 4 }}>Martín García</div>
            <div style={{ fontSize: 12, color: '#888', fontFamily: "'DM Mono', monospace", textAlign: 'center', marginBottom: 24 }}>martin@gmail.com</div>

            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#555', marginBottom: 12 }}>¿QUÉ DEPORTES TE INTERESAN?</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
              {deportes.map(d => (
                <div key={d} onClick={() => toggleDeporte(d)} style={{
                  padding: '8px 16px', borderRadius: 100, fontSize: 12,
                  fontFamily: "'DM Mono', monospace", cursor: 'pointer',
                  border: `1px solid ${deportesSel.includes(d) ? '#C8F03C' : '#333'}`,
                  color: deportesSel.includes(d) ? '#C8F03C' : '#888',
                  background: deportesSel.includes(d) ? 'rgba(200,240,60,.08)' : 'none'
                }}>{d}</div>
              ))}
            </div>

            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: '#555', marginBottom: 12 }}>MIS CLUBES FAVORITOS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
              {clubes.map(c => (
                <div key={c} onClick={() => toggleClub(c)} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 14px', background: '#242424', borderRadius: 10,
                  border: `1px solid ${clubesSel.includes(c) ? '#C8F03C' : 'transparent'}`,
                  cursor: 'pointer'
                }}>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{c}</div>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%',
                    border: `1px solid ${clubesSel.includes(c) ? '#C8F03C' : '#333'}`,
                    background: clubesSel.includes(c) ? '#C8F03C' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: '#0D0D0D'
                  }}>{clubesSel.includes(c) ? '✓' : ''}</div>
                </div>
              ))}
            </div>

            <button onClick={() => { setLogueado(true); onCerrar() }} style={{
              width: '100%', padding: 14, borderRadius: 10, border: 'none',
              background: '#C8F03C', color: '#0D0D0D', fontSize: 14,
              fontWeight: 500, cursor: 'pointer'
            }}>Guardar preferencias →</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Sidebar