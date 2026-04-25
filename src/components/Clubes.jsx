import { useState } from 'react'

const clubes = [
  { icon: '🏉', nombre: 'PDERC', deporte: 'RUGBY · PUNTA DEL ESTE', eventos: 6, categorias: 4, redes: ['📷', '📘', '🐦'] },
  { icon: '🎾', nombre: 'Club de Tenis PDE', deporte: 'TENIS · PUNTA DEL ESTE', eventos: 4, categorias: 3, redes: ['📷', '📘'] },
  { icon: '🏑', nombre: 'Hockey Maldonado', deporte: 'HOCKEY · MALDONADO', eventos: 5, categorias: 5, redes: ['📷', '📘', '🐦'] },
  { icon: '⚽', nombre: 'Club Ariel', deporte: 'FÚTBOL · PUNTA DEL ESTE', eventos: 8, categorias: 6, redes: ['📷', '📘'] },
  { icon: '🏉', nombre: 'Los Arrayanes', deporte: 'RUGBY · SAN CARLOS', eventos: 3, categorias: 3, redes: ['📷'] },
  { icon: '🏊', nombre: 'Club Náutico PDE', deporte: 'NATACIÓN · PUNTA DEL ESTE', eventos: 4, categorias: 4, redes: ['📷', '📘'] },
]

function Clubes() {
  const [favs, setFavs] = useState([])

  const toggleFav = (nombre) => {
    setFavs(prev => prev.includes(nombre) ? prev.filter(f => f !== nombre) : [...prev, nombre])
  }

  return (
    <div style={{ padding: '32px 40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32 }}>CLUBES</div>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#C8F03C', cursor: 'pointer' }}>Ver todos →</span>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 1, background: '#222', border: '1px solid #222',
        borderRadius: 16, overflow: 'hidden'
      }}>
        {clubes.map((c, i) => (
          <div key={i} style={{ background: '#0D0D0D', padding: '28px 24px', cursor: 'pointer', position: 'relative' }}>
            <div style={{ fontSize: 28, marginBottom: 14 }}>{c.icon}</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, marginBottom: 4 }}>{c.nombre}</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: '#888', marginBottom: 14 }}>{c.deporte}</div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: '#C8F03C' }}>{c.eventos}</div>
                <div style={{ fontSize: 9, color: '#888', fontFamily: "'DM Mono', monospace" }}>EVENTOS</div>
              </div>
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: '#C8F03C' }}>{c.categorias}</div>
                <div style={{ fontSize: 9, color: '#888', fontFamily: "'DM Mono', monospace" }}>CATEGORÍAS</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {c.redes.map((r, j) => (
                <div key={j} style={{
                  width: 26, height: 26, borderRadius: 6,
                  background: '#242424', border: '1px solid #333',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12
                }}>{r}</div>
              ))}
            </div>
            <button onClick={() => toggleFav(c.nombre)} style={{
              position: 'absolute', top: 24, right: 44,
              background: 'none', border: 'none', fontSize: 16, cursor: 'pointer',
              color: favs.includes(c.nombre) ? '#C8F03C' : '#333'
            }}>{favs.includes(c.nombre) ? '★' : '☆'}</button>
            <div style={{ position: 'absolute', top: 24, right: 20, color: '#333', fontSize: 16 }}>↗</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Clubes