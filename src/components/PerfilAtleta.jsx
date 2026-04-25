import { useState } from 'react'

const atleta = {
  nombre: 'Marcos Leal',
  deporte: 'RUGBY',
  club: 'PDERC',
  posicion: 'Apertura',
  edad: 24,
  ciudad: 'Punta del Este',
  desde: '2019',
  bio: 'Jugador de rugby con 5 años en PDERC. Tres veces figura del torneo departamental. Apasionado del deporte y la comunidad.',
  stats: [
    { num: '47', label: 'PARTIDOS' },
    { num: '23', label: 'TRIES' },
    { num: '3', label: 'TORNEOS' },
    { num: '156', label: 'SEGUIDORES' },
  ],
  resultados: [
    { evento: 'Torneo de Invierno', fecha: 'HOY', resultado: 'Figura — 2 tries', color: '#C8F03C' },
    { evento: 'Clausura Departamental', fecha: 'MAY 2025', resultado: '1 try', color: '#E8593C' },
    { evento: 'Copa Maldonado', fecha: 'ABR 2025', resultado: 'Figura — 3 tries', color: '#C8F03C' },
    { evento: 'Torneo de Verano', fecha: 'FEB 2025', resultado: '2 tries', color: '#E8593C' },
  ],
  proximos: [
    { evento: 'Amistoso vs. Carrasco Polo', fecha: '29 JUN', lugar: 'San Carlos' },
    { evento: 'Torneo Clausura — Fecha 5', fecha: '05 JUL', lugar: 'Canteras' },
  ],
  privacidad: {
    resultados: true,
    estadisticas: true,
    contacto: false,
  }
}

function PerfilAtleta() {
  const [privacidad, setPrivacidad] = useState(atleta.privacidad)
  const [siguiendo, setSiguiendo] = useState(false)
  const [editando, setEditando] = useState(false)

  const togglePrivacidad = (key) => {
    setPrivacidad(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 20px' }}>

      {/* HEADER */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto',
        gap: 24, marginBottom: 32, paddingBottom: 32,
        borderBottom: '1px solid var(--borde)'
      }}>
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, #E8593C, #C8F03C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, border: '3px solid var(--borde)'
          }}>🏉</div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, lineHeight: 1, color: 'var(--texto-primario)', marginBottom: 6 }}>{atleta.nombre}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <span style={{ padding: '4px 12px', borderRadius: 100, fontSize: 10, fontFamily: "'DM Mono', monospace", border: '1px solid #E8593C', color: '#E8593C' }}>{atleta.deporte}</span>
              <span style={{ padding: '4px 12px', borderRadius: 100, fontSize: 10, fontFamily: "'DM Mono', monospace", border: '1px solid var(--borde)', color: 'var(--texto-secundario)' }}>{atleta.posicion}</span>
              <span style={{ padding: '4px 12px', borderRadius: 100, fontSize: 10, fontFamily: "'DM Mono', monospace", border: '1px solid var(--borde)', color: 'var(--texto-secundario)' }}>🏟 {atleta.club}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--texto-secundario)', fontWeight: 300 }}>{atleta.bio}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
          <button onClick={() => setSiguiendo(!siguiendo)} style={{
            padding: '10px 24px', borderRadius: 100, fontSize: 13,
            fontWeight: 500, cursor: 'pointer', border: 'none',
            background: siguiendo ? 'var(--bg-secundario)' : '#C8F03C',
            color: siguiendo ? 'var(--texto-primario)' : '#0D0D0D',
            border: siguiendo ? '1px solid var(--borde)' : 'none'
          }}>{siguiendo ? '✓ Siguiendo' : '+ Seguir'}</button>
          <button onClick={() => setEditando(!editando)} style={{
            padding: '8px 16px', borderRadius: 100, fontSize: 11,
            cursor: 'pointer', background: 'none', fontFamily: "'DM Mono', monospace",
            border: '1px solid var(--borde)', color: 'var(--texto-secundario)'
          }}>⚙ Privacidad</button>
        </div>
      </div>

      {/* PANEL PRIVACIDAD */}
      {editando && (
        <div style={{
          background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
          borderRadius: 12, padding: 24, marginBottom: 32
        }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, marginBottom: 16, color: 'var(--texto-primario)' }}>CONFIGURAR PRIVACIDAD</div>
          {[
            { key: 'resultados', label: 'Mostrar mis resultados públicamente' },
            { key: 'estadisticas', label: 'Mostrar mis estadísticas' },
            { key: 'contacto', label: 'Permitir que me contacten' },
          ].map(item => (
            <div key={item.key} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px 0', borderBottom: '1px solid var(--borde)'
            }}>
              <span style={{ fontSize: 13, color: 'var(--texto-primario)' }}>{item.label}</span>
              <div onClick={() => togglePrivacidad(item.key)} style={{
                width: 44, height: 24, borderRadius: 100, cursor: 'pointer',
                background: privacidad[item.key] ? '#C8F03C' : 'var(--bg-terciario)',
                position: 'relative', transition: 'background .2s'
              }}>
                <div style={{
                  position: 'absolute', top: 2,
                  left: privacidad[item.key] ? 22 : 2,
                  width: 20, height: 20, borderRadius: '50%',
                  background: privacidad[item.key] ? '#0D0D0D' : 'var(--texto-secundario)',
                  transition: 'left .2s'
                }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STATS */}
      {privacidad.estadisticas && (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 1, background: 'var(--borde)',
          borderRadius: 12, overflow: 'hidden', marginBottom: 32
        }}>
          {atleta.stats.map((s, i) => (
            <div key={i} style={{ background: 'var(--bg)', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40, color: '#C8F03C', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--texto-secundario)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

        {/* RESULTADOS */}
        {privacidad.resultados && (
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, marginBottom: 16, color: 'var(--texto-primario)' }}>MIS RESULTADOS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--borde)', borderRadius: 12, overflow: 'hidden' }}>
              {atleta.resultados.map((r, i) => (
                <div key={i} style={{ background: 'var(--bg)', padding: '16px 20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--texto-primario)' }}>{r.evento}</span>
                    <span style={{ fontSize: 10, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace" }}>{r.fecha}</span>
                  </div>
                  <span style={{ fontSize: 11, color: r.color, fontFamily: "'DM Mono', monospace" }}>✦ {r.resultado}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRÓXIMOS EVENTOS */}
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, marginBottom: 16, color: 'var(--texto-primario)' }}>PRÓXIMOS EVENTOS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--borde)', borderRadius: 12, overflow: 'hidden' }}>
            {atleta.proximos.map((p, i) => (
              <div key={i} style={{ background: 'var(--bg)', padding: '16px 20px' }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--texto-primario)', marginBottom: 4 }}>{p.evento}</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ fontSize: 11, color: '#C8F03C', fontFamily: "'DM Mono', monospace" }}>{p.fecha}</span>
                  <span style={{ fontSize: 11, color: 'var(--texto-secundario)' }}>{p.lugar}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default PerfilAtleta