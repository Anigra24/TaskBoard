
function ConfirmDialog({
  open,
  title = 'Confirm action',
  message = 'Are you sure you want to continue?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  destructive = false,
  loading = false
}) {
  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget && !loading) onCancel();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1200,
        display: 'grid',
        placeItems: 'center',
        padding: 18,
        background: 'rgba(15, 23, 42, 0.5)'
      }}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        style={{
          width: 'min(100%, 420px)',
          background: '#ffffff',
          borderRadius: 14,
          padding: 25,
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
        }}
      >
        <h2 id="confirm-dialog-title" style={{ fontSize: 19, marginBottom: 9 }}>
          {title}
        </h2>

        <p style={{ color: '#778196', fontSize: 13, lineHeight: 1.6, marginBottom: 23 }}>
          {message}
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            style={{
              border: '1px solid #e7eaf1',
              background: '#ffffff',
              borderRadius: 8,
              padding: '10px 15px',
              fontWeight: 600
            }}
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            style={{
              border: 0,
              background: destructive ? '#d14343' : '#4f46e5',
              color: '#ffffff',
              borderRadius: 8,
              padding: '10px 15px',
              fontWeight: 700,
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Please wait...' : confirmText}
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmDialog;
