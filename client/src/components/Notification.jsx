
function Notification({ message, type = 'success', onClose }) {
  if (!message) return null;

  const colors = {
    success: { background: '#eaf8f0', color: '#16875d', border: '#c8ead7' },
    error: { background: '#fff1f1', color: '#b42318', border: '#f4cccc' },
    info: { background: '#eef3ff', color: '#3455a4', border: '#d4dfff' }
  };

  const style = colors[type] || colors.info;

  return (
    <div
      role="status"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '12px 15px',
        borderRadius: 9,
        border: `1px solid ${style.border}`,
        background: style.background,
        color: style.color,
        fontSize: 13,
        fontWeight: 600
      }}
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          style={{
            border: 0,
            background: 'transparent',
            color: 'inherit',
            fontSize: 18
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default Notification;
