import { useState } from 'react'

const eventos = [
  { dia: '18', mes: 'JUN', club: 'PDERC', nombre: 'Torneo de Invierno — M18', lugar: '📍 Cancha PDERC, Canteras', deporte: 'rugby', color: '#E8593C' },
  { dia: '22', mes: 'JUN', club: 'CLUB DE TENIS PDE', nombre: 'Circuito Abierto — Dobles Mixtos', lugar: '📍 Club de Golf, Punta del Este', deporte: 'tenis', color: '#3B8BD4' },
  { dia: '23', mes: 'JUN', club: 'HOCKEY MALDONADO', nombre: 'Gira Montevideo — Damas Primera', lugar: '📍 Parque Rodó, Montevideo', deporte: 'hockey', color: '#C8F03C' },
  { dia: '28', mes: 'JUN', club: 'CLUB ARIEL', nombre: 'Torneo Clausura — Fecha 5', lugar: '📍 Estadio Ariel, Punta del Este', deporte: 'futbol', color: '#9F7AEA' },
  { dia: '29', mes: 'JUN', club: 'LOS ARRAYANES', nombre: 'Amistoso vs. Carrasco Polo', lugar: '📍 San Carlos', deporte: 'rugby', color: '#E8593C' },
  { dia: '30', mes: 'JUN', club: 'CLUB NÁUTICO PDE', nombre: 'Campeonato Departamental — Infantil', lugar: '📍 Piscina Municipal, Maldonado', deporte: 'natacion', color: '#38B2AC' },
]

const filtros = ['todos', 'rugby', 'tenis', 'hockey', 'futbol', 'natacion']

function Agenda() {
  const [filtro, setFiltro] = useState('todos')
  const eventosFiltrados = eventos.filter(e => filtro === 'todos' || e.deporte === filtro)

  return (
    <div style={{ padding: '32px 40px', borderBottom: '1px solid var(--borde)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: 'var(--texto-primario)' }}>PRÓXIMOS EVENTOS</div>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#C8F03C', cursor: 'pointer' }}>Ver todo →</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {filtros.map(f => (
          <button key={f} onClick={() => setFiltro(f)} style={{
            padding: '6px 16px', borderRadius: 100,
            border: '1px solid', fontSize: 11, cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif", textTransform: 'capitalize',
            background: filtro === f ? '#C8F03C' : 'var(--bg-secundario)',
            borderColor: filtro === f ? '#C8F03C' : 'var(--borde)',
            color: filtro === f ? '#0D0D0D' : 'var(--texto-secundario)',
          }}>{f}</button>
        ))}
      </div>

      {eventosFiltrados.map((e, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '70px 1fr auto',
          alignItems: 'center', gap: 20, padding: '16px 12px',
          borderBottom: '1px solid var(--borde)', cursor: 'pointer'
        }}>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: '#C8F03C', lineHeight: 1 }}>{e.dia}</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'var(--texto-secundario)' }}>{e.mes}</div>
          </div>
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: 'var(--texto-secundario)', marginBottom: 3 }}>{e.club}</div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2, color: 'var(--texto-primario)' }}>{e.nombre}</div>
            <div style={{ fontSize: 11, color: 'var(--texto-secundario)' }}>{e.lugar}</div>
          </div>
          <span style={{
            padding: '4px 12px', borderRadius: 100, fontSize: 10,
            fontFamily: "'DM Mono', monospace",
            border: `1px solid ${e.color}`, color: e.color
          }}>{e.deporte.toUpperCase()}</span>
        </div>
      ))}
    </div>
  )
}

export default Agenda