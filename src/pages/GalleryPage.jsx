function GalleryCardPhoto({ src, title }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={title || 'Rasm'}
        onError={() => setFailed(true)}
        className="portrait-card-img"
        style={{
          width: '100%',
          height: '230px',
          objectFit: 'cover',
          borderRadius: '14px',
          marginBottom: '12px',
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '230px',
        borderRadius: '14px',
        marginBottom: '12px',
        background: 'var(--surface-alt)',
        border: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        padding: '12px',
        textAlign: 'center',
        color: 'var(--text-muted)',
      }}
    >
      <span style={{ fontSize: '2.2rem' }}>🖼️</span>
      <span style={{ fontSize: '0.78rem', wordBreak: 'break-all' }}>
        Fayl topilmadi: {src || 'manzil bo‘sh'}
      </span>
    </div>
  );
}