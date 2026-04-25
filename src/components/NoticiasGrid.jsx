const noticias = [
  { deporte: 'TENIS', color: '#3B8BD4', titulo: 'Circuito Abierto: inscripciones abiertas hasta el viernes', bajada: 'El torneo de dobles mixtos acepta hasta 32 parejas. Ya hay 18 confirmadas.', club: 'CLUB DE TENIS PDE' },
  { deporte: 'HOCKEY', color: '#C8F03C', titulo: 'Las Panteras viajan a Montevideo para la gira más importante del año', bajada: 'El equipo femenino enfrentará a tres clubes capitalinos en un fin de semana clave.', club: 'HOCKEY MALDONADO' },
  { deporte: 'FÚTBOL', color: '#9F7AEA', titulo: 'Club Ariel suma su cuarta victoria y lidera el Clausura', bajada: 'Con un gol en el último minuto, el Rojo se afianza en lo más alto con 12 puntos.', club: 'CLUB ARIEL' },
  { deporte: 'NATACIÓN', color: '#38B2AC', titulo: 'Tres nadadores de Maldonado al campeonato nacional sub-16', bajada: 'El Club Náutico confirmó clasificación en 100m libre, 200m pecho y relevos.', club: 'CLUB NÁUTICO PDE' },
]

function NoticiasGrid() {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 1fr',
      gap: 1, background: 'var(--borde)', borderBottom: '1px solid var(--borde)'
    }}>
      {noticias.map((n, i) => (
        <div key={i} style={{
          background: 'var(--bg)', padding: '28px 32px', cursor: 'pointer'
        }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 10,
            letterSpacing: 1.5, marginBottom: 10, color: n.color
          }}>{n.deporte} ✦</div>
          <div style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.35, marginBottom: 8, color: 'var(--texto-primario)' }}>{n.titulo}</div>
          <div style={{ fontSize: 13, color: 'var(--texto-secundario)', lineHeight: 1.55, marginBottom: 14, fontWeight: 300 }}>{n.bajada}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace" }}>{n.club}</span>
            <span style={{ color: 'var(--texto-secundario)', fontSize: 16 }}>↗</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default NoticiasGrid