
function Badge({ children, variant = 'neutral' }) {
  const variants = {
    neutral: { background: '#f1f2f5', color: '#697386' },
    success: { background: '#e7f7ef', color: '#16875d' },
    warning: { background: '#fff4dc', color: '#a66a12' },
    danger: { background: '#fff0f0', color: '#d14343' },
    primary: { background: '#eeedff', color: '#4f46e5' }
  };

  const style = variants[variant] || variants.neutral;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: 20,
        padding: '5px 10px',
        fontSize: 11,
        fontWeight: 700,
        background: style.background,
        color: style.color,
        whiteSpace: 'nowrap'
      }}
    >
      {children}
    </span>
  );
}

export default Badge;
