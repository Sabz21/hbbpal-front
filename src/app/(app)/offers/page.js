'use client';

export default function OffersPage() {
  const categories = [
    { label: 'Sports', emoji: '🏅' },
    { label: 'Ticketing', emoji: '🎟️' },
    { label: 'Food & Groceries', emoji: '🍔' },
    { label: 'High-Tech', emoji: '💻' },
    { label: 'Fashion & Beauty', emoji: '👗' },
    { label: 'Home', emoji: '🏠' },
    { label: 'Wellness & Health', emoji: '🧘‍♀️' },
    { label: 'Pets', emoji: '🐾' },
    { label: 'Education', emoji: '🎓' },
  ];

  return (
    <>
      {/* 🔝 DEALS HEADER (search alignée avec la TopBar) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
        }}
      >
        {/* Left spacer (for alignment symmetry) */}
        <div style={{ width: 120 }} />

        {/* Right spacer (icons already in TopBar) */}
        <div style={{ width: 120 }} />
      </div>

      {/* Title + description */}
      <h1>Available deals</h1>
      <p>Enjoy exclusive benefits with our partner brands.</p>

      {/* Categories */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: 16,
          marginTop: 24,
        }}
      >
        {categories.map(cat => (
          <div
            key={cat.label}
            style={{
              padding: 18,
              borderRadius: 14,
              background: '#f8fafc',
              border: '1px solid #e5e7eb',
              textAlign: 'center',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 30 }}>{cat.emoji}</div>
            <div
              style={{
                marginTop: 10,
                fontWeight: 600,
                fontSize: 14,
                color: '#0f172a',
              }}
            >
              {cat.label}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
