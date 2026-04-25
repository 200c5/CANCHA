const sponsors = [
  {
    nombre: 'Mercado Pago',
    color: '#C8F03C',
    descripcion: 'Pagá la cuota del club sin ir al banco. Débito automático para socios.',
    cta: 'Conocé más →'
  },
  {
    nombre: 'Toyota PDE',
    color: '#3B8BD4',
    descripcion: 'Vehículos oficiales del deporte local. Test drive disponible.',
    cta: 'Ver modelos →'
  },
  {
    nombre: 'Tu marca aquí',
    color: '#333',
    descripcion: 'Llegá a toda la comunidad deportiva de Punta del Este y Maldonado.',
    cta: 'Consultar →'
  },
]

function PublicidadBanner() {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
      borderTop: '1px solid #222', borderBottom: '1px solid #222'
    }}>
      {sponsors.map((s, i) => (
        <div key={i} style={{
          padding: '28px 32px', borderRight: i < 2 ? '1px solid #222' : 'none',
          background: '#111', cursor: 'pointer', transition: 'background .15s'
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#181818'}
          onMouseLeave={e => e.currentTarget.style.background = '#111'}
        >
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 9,
            color: '#444', letterSpacing: 1.5, marginBottom: 10
          }}>
            {i === 2 ? 'ESPACIO DISPONIBLE' : 'SPONSOR OFICIAL'}
          </div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 28,
            color: s.color, letterSpacing: 1, marginBottom: 8
          }}>{s.nombre}</div>
          <div style={{
            fontSize: 12, color: '#888', lineHeight: 1.55,
            marginBottom: 16, fontWeight: 300
          }}>{s.descripcion}</div>
          <span style={{
            fontSize: 11, fontFamily: "'DM Mono', monospace",
            color: s.color, letterSpacing: .5
          }}>{s.cta}</span>
        </div>
      ))}
    </div>
  )
}

export default PublicidadBanner