import { useState } from 'react'

const evento = {
  nombre: 'FIESTA LOBOS RFC',
  subtitulo: 'Juntamos para el viaje',
  fecha: 'VIERNES 16 DE MAYO',
  hora: '20:00 HS',
  lugar: 'Club de Lobos',
  direccion: 'Punta del Este, Maldonado',
  precio: 600,
  totalEntradas: 200,
  descripcion: 'La gran fiesta del Rugby Club Lobos para juntar fondos para el viaje. Música, comida y toda la familia rugbier de Punta del Este. No te la perdás.',
}

function EventoLobos({ usuario }) {
  const [cantidad, setCantidad] = useState(1)
  const [vendidas, setVendidas] = useState(47)
  const [comprado, setComprado] = useState(false)
  const [paso, setPaso] = useState(1)
  const [nombre, setNombre] = useState(usuario?.nombre || '')
  const [email, setEmail] = useState(usuario?.email || '')

  const disponibles = evento.totalEntradas - vendidas
  const porcentaje = (vendidas / evento.totalEntradas) * 100

  const handleComprar = () => {
    if (paso === 1) { setPaso(2); return }
    if (paso === 2) {
      setVendidas(v => v + cantidad)
      setComprado(true)
      setPaso(3)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 20px' }}>

      {/* HERO EVENTO */}
      <div style={{
        background: 'linear-gradient(135deg, #1a0a00, #2a1500)',
        border: '1px solid #E8593C',
        borderRadius: 20, padding: '48px 40px', marginBottom: 32,
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 200, height: 200, borderRadius: '50%',
          background: 'rgba(232,89,60,.08)'
        }} />
        <div style={{
          fontFamily: "'DM Mono', monospace", fontSize: 10,
          color: '#E8593C', letterSpacing: 2, marginBottom: 16,
          display: 'flex', alignItems: 'center', gap: 10
        }}>
          <span style={{
            background: '#E8593C', color: '#fff',
            padding: '2px 8px', borderRadius: 100, fontSize: 9
          }}>● ENTRADAS DISPONIBLES</span>
          RUGBY · LOBOS RFC
        </div>

        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px, 7vw, 80px)', lineHeight: .92,
          marginBottom: 12, color: '#F5F4F0'
        }}>
          {evento.nombre}<br />
          <span style={{ color: '#E8593C' }}>{evento.subtitulo.toUpperCase()}</span>
        </h1>

        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginTop: 24 }}>
          {[
            { icon: '📅', label: evento.fecha },
            { icon: '🕗', label: evento.hora },
            { icon: '📍', label: evento.lugar },
            { icon: '💰', label: `$${evento.precio} pesos` },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)',
              borderRadius: 100, padding: '8px 16px'
            }}>
              <span>{item.icon}</span>
              <span style={{ fontSize: 13, color: '#F5F4F0', fontFamily: "'DM Mono', monospace" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>

        {/* INFO */}
        <div>
          <div style={{
            background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
            borderRadius: 16, padding: 28, marginBottom: 20
          }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, marginBottom: 12, color: 'var(--texto-primario)' }}>SOBRE EL EVENTO</div>
            <p style={{ fontSize: 14, color: 'var(--texto-secundario)', lineHeight: 1.7, fontWeight: 300 }}>{evento.descripcion}</p>
          </div>

          {/* MAPA PLACEHOLDER */}
          <div style={{
            background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
            borderRadius: 16, padding: 28
          }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, marginBottom: 16, color: 'var(--texto-primario)' }}>UBICACIÓN</div>
            <div style={{
              background: 'var(--bg)', borderRadius: 12, height: 160,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid var(--borde)', flexDirection: 'column', gap: 8
            }}>
              <span style={{ fontSize: 32 }}>📍</span>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--texto-primario)' }}>{evento.lugar}</div>
              <div style={{ fontSize: 12, color: 'var(--texto-secundario)' }}>{evento.direccion}</div>
            </div>
          </div>
        </div>

        {/* PANEL COMPRA */}
        <div style={{
          background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
          borderRadius: 16, padding: 28, height: 'fit-content',
          position: 'sticky', top: 80
        }}>

          {!comprado ? (
            <>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, marginBottom: 4, color: 'var(--texto-primario)' }}>
                {paso === 1 ? 'COMPRÁ TU ENTRADA' : 'TUS DATOS'}
              </div>

              {/* DISPONIBILIDAD */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 11, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace" }}>{vendidas} vendidas</span>
                  <span style={{ fontSize: 11, color: disponibles < 30 ? '#E8593C' : '#C8F03C', fontFamily: "'DM Mono', monospace" }}>{disponibles} disponibles</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg)', borderRadius: 100, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${porcentaje}%`, background: porcentaje > 80 ? '#E8593C' : '#C8F03C', borderRadius: 100, transition: 'width .5s' }} />
                </div>
              </div>

              {paso === 1 && (
                <>
                  {/* CANTIDAD */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--texto-secundario)', marginBottom: 10 }}>CANTIDAD</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <button onClick={() => setCantidad(c => Math.max(1, c - 1))} style={{
                        width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--borde)',
                        background: 'var(--bg)', color: 'var(--texto-primario)', fontSize: 18, cursor: 'pointer'
                      }}>−</button>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: 'var(--texto-primario)', minWidth: 30, textAlign: 'center' }}>{cantidad}</span>
                      <button onClick={() => setCantidad(c => Math.min(10, c + 1))} style={{
                        width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--borde)',
                        background: 'var(--bg)', color: 'var(--texto-primario)', fontSize: 18, cursor: 'pointer'
                      }}>+</button>
                    </div>
                  </div>

                  {/* PRECIO */}
                  <div style={{
                    background: 'var(--bg)', borderRadius: 12, padding: '16px 20px',
                    marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <span style={{ fontSize: 13, color: 'var(--texto-secundario)' }}>{cantidad} entrada{cantidad > 1 ? 's' : ''} × $600</span>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#C8F03C' }}>${(cantidad * evento.precio).toLocaleString()}</span>
                  </div>
                </>
              )}

              {paso === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nombre completo"
                    style={{ background: 'var(--bg)', border: '1px solid var(--borde)', borderRadius: 10, padding: '12px 16px', color: 'var(--texto-primario)', fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: 'none' }} />
                  <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email"
                    style={{ background: 'var(--bg)', border: '1px solid var(--borde)', borderRadius: 10, padding: '12px 16px', color: 'var(--texto-primario)', fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: 'none' }} />
                  <div style={{ background: 'var(--bg)', borderRadius: 10, padding: '12px 16px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, color: 'var(--texto-secundario)' }}>Total a pagar</span>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: '#C8F03C' }}>${(cantidad * evento.precio).toLocaleString()}</span>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace", textAlign: 'center' }}>
                    PAGO EN LA PUERTA O POR TRANSFERENCIA
                  </div>
                </div>
              )}

              <button onClick={handleComprar} style={{
                width: '100%', padding: 14, borderRadius: 10, border: 'none',
                background: '#E8593C', color: '#fff',
                fontSize: 14, fontWeight: 500, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif"
              }}>
                {paso === 1 ? 'Continuar →' : 'Confirmar entrada →'}
              </button>

              {paso === 2 && (
                <button onClick={() => setPaso(1)} style={{
                  width: '100%', padding: 10, borderRadius: 10, marginTop: 8,
                  background: 'none', border: '1px solid var(--borde)',
                  color: 'var(--texto-secundario)', fontSize: 13, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif"
                }}>← Volver</button>
              )}
            </>
          ) : (
            /* CONFIRMACIÓN */
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#C8F03C', marginBottom: 8 }}>¡ENTRADA CONFIRMADA!</div>
              <div style={{ fontSize: 13, color: 'var(--texto-secundario)', lineHeight: 1.6, marginBottom: 20 }}>
                {cantidad} entrada{cantidad > 1 ? 's' : ''} para <strong style={{ color: 'var(--texto-primario)' }}>{nombre}</strong>.<br />
                Te esperamos el 16 de Mayo a las 20:00 hs.
              </div>
              <div style={{
                background: 'var(--bg)', border: '1px solid #C8F03C',
                borderRadius: 12, padding: 16, marginBottom: 16
              }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--texto-secundario)', marginBottom: 4 }}>TU CÓDIGO</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#C8F03C', letterSpacing: 4 }}>
                  LOBOS-{Math.random().toString(36).substr(2, 6).toUpperCase()}
                </div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace' }}>
                MOSTRÁ ESTE CÓDIGO EN LA PUERTA
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default EventoLobos