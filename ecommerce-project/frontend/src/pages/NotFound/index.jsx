import React from 'react';

export default function NotFound({ onNavigate }) {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: '120px',
        fontWeight: 800,
        color: 'var(--accent-gold)',
        marginBottom: '16px',
        lineHeight: 1
      }}>404</h1>
      
      <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '480px', margin: '0 auto 40px auto' }}>
        The luxury curation you are looking for has either moved elsewhere or does not exist.
      </p>

      <button onClick={() => onNavigate('/')} className="btn-primary">
        Return to Safety
      </button>
    </div>
  );
}
