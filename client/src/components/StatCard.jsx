
function StatCard({ label, value, detail, icon, accent }) {
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e7eaf1',
        borderRadius: 14,
        padding: 22,
        minWidth: 0,
        boxShadow: '0 4px 20px rgba(25,35,60,0.04)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#778196', fontSize: 13, fontWeight: 600 }}>{label}</span>
        <span
          style={{
            width: 38,
            height: 38,
            display: 'grid',
            placeItems: 'center',
            borderRadius: 11,
            background: `${accent}18`,
            color: accent,
            fontSize: 19,
            fontWeight: 700
          }}
        >
          {icon}
        </span>
      </div>

      <div style={{ fontSize: 30, fontWeight: 800, color: '#172033', marginTop: 15 }}>
        {value ?? 0}
      </div>

      <div style={{ color: '#778196', fontSize: 12, marginTop: 5 }}>{detail}</div>
    </div>
  );
}

export default StatCard;
