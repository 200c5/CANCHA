const items = [
  '🏉 TORNEO INVIERNO · RUGBY M18 · HOY 10:00',
  '🎾 CIRCUITO ABIERTO TENIS · SÁB 22',
  '🏑 HOCKEY FEMENINO · GIRA MVDEO · DOM 23',
  '⚽ CLAUSURA FECHA 4 · CLUB ARIEL · SÁB 28',
  '🏊 CAMPEONATO DPTO NATACIÓN · LUN 30',
]

function Ticker() {
  const repeated = [...items, ...items]
  return (
    <div style={{ background: '#C8F03C', overflow: 'hidden', padding: '10px 0', whiteSpace: 'nowrap' }}>
      <div style={{ display: 'inline-block', animation: 'ticker 30s linear infinite' }}>
        {repeated.map((item, i) => (
          <span key={i}>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: '#0D0D0D', letterSpacing: 1, marginRight: 50 }}>{item}</span>
            <span style={{ color: 'rgba(0,0,0,.35)', marginRight: 50 }}>✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }`}</style>
    </div>
  )
}

export default Ticker