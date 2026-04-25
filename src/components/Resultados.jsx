const resultados = [
  { local: 'PDERC', golesL: 38, visitante: 'Los Arrayanes', golesV: 7, deporte: 'RUGBY', fecha: 'HOY', color: '#E8593C' },
  { local: 'Club Ariel', golesL: 2, visitante: 'Deportivo Maldonado', golesV: 1, deporte: 'FÚTBOL', fecha: 'AYER', color: '#9F7AEA' },
  { local: 'Hockey Maldonado', golesL: 3, visitante: 'Carrasco HC', golesV: 3, deporte: 'HOCKEY', fecha: 'SÁB 15', color: '#C8F03C' },
  { local: 'PDERC M18', golesL: 14, visitante: 'Trébol RC', golesV: 21, deporte: 'RUGBY', fecha: 'SÁB 15', color: '#E8593C' },
]

function Resultados() {
  return (
    <div style={{ padding: '32px 40px', borderBottom: '1px solid #222' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32 }}>RESULTADOS</div>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#C8F03C', cursor: 'pointer' }}>Ver todos →</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: '#222', borderRadius: 12, overflow: 'hidden' }}>
        {resultados.map((r, i) => (
          <div key={i} style={{
            background: '#0D0D0D', padding: '18px 24px',
            display: 'grid', gridTemplateColumns: '1fr auto 1fr auto auto',
            alignItems: 'center', gap: 16, cursor: 'pointer'
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#111'}
            onMouseLeave={e => e.currentTarget.style.background = '#0D0D0D'}
          >
            <div style={{ fontSize: 14, fontWeight: 500, textAlign: 'right' }}>{r.local}</div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: '#1A1A1A', padding: '8px 16px', borderRadius: 8
            }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, color: r.golesL > r.golesV ? '#C8F03C' : '#F5F4F0', lineHeight: 1 }}>{r.golesL}</span>
              <span style={{ color: '#444', fontSize: 12 }}>—</span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, color: r.golesV > r.golesL ? '#C8F03C' : '#F5F4F0', lineHeight: 1 }}>{r.golesV}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{r.visitante}</div>
            <span style={{
              padding: '3px 10px', borderRadius: 100, fontSize: 9,
              fontFamily: "'DM Mono', monospace",
              border: `1px solid ${r.color}`, color: r.color
            }}>{r.deporte}</span>
            <span style={{ fontSize: 10, color: '#888', fontFamily: "'DM Mono', monospace", whiteSpace: 'nowrap' }}>{r.fecha}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Resultados