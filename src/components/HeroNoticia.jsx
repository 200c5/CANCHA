function HeroNoticia() {
  return (
    <div style={{
      padding: '40px', borderBottom: '1px solid var(--borde)', cursor: 'pointer'
    }}>
      <div style={{
        fontFamily: "'DM Mono', monospace", fontSize: 10,
        color: '#C8F03C', letterSpacing: 2, marginBottom: 16,
        display: 'flex', alignItems: 'center', gap: 10
      }}>
        <span style={{
          background: '#C8F03C', color: '#0D0D0D',
          padding: '2px 8px', borderRadius: 100, fontSize: 9, fontWeight: 500,
          animation: 'pulse 2s ease-in-out infinite'
        }}>● EN VIVO</span>
        RUGBY · PUNTA DEL ESTE
      </div>
      <h1 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 0.95,
        marginBottom: 16, color: 'var(--texto-primario)'
      }}>
        PDERC GOLEA <span style={{ color: '#C8F03C' }}>38-7</span> EN EL TORNEO DE INVIERNO
      </h1>
      <p style={{
        color: 'var(--texto-secundario)', fontSize: 15, lineHeight: 1.65,
        maxWidth: 600, marginBottom: 20, fontWeight: 300
      }}>
        El equipo de primera división de Punta del Este Rugby Club se impuso con autoridad ante Los Arrayanes en un partido que definió el liderazgo del grupo A. El apertura Marcos Leal fue figura con tres tries.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{
          background: 'var(--bg-secundario)', border: '1px solid var(--borde)',
          padding: '5px 12px', borderRadius: 100,
          fontFamily: "'DM Mono', monospace", fontSize: 10,
          color: 'var(--texto-primario)'
        }}>🏉 PDERC</span>
        <span style={{ fontSize: 12, color: 'var(--texto-secundario)', fontFamily: "'DM Mono', monospace" }}>HOY · 11:45</span>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }`}</style>
    </div>
  )
}

export default HeroNoticia