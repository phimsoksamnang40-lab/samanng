import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '64px 0 32px 0',
      marginTop: '64px'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '48px',
        marginBottom: '48px'
      }}>
        {/* Brand column */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '16px', fontSize: '20px' }}>AURA</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7' }}>
            Elevating everyday spaces with minimal, clean, and premium aesthetics. Experience curated living.
          </p>
        </div>

        {/* Collections links */}
        <div>
          <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px', fontSize: '16px' }}>Shop Collections</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#electronics" onClick={() => onNavigate('/products?categoryId=1')} style={{ color: 'var(--text-secondary)' }}>Electronics</a></li>
            <li><a href="#apparel" onClick={() => onNavigate('/products?categoryId=2')} style={{ color: 'var(--text-secondary)' }}>Apparel</a></li>
          </ul>
        </div>

        {/* Support links */}
        <div>
          <h4 style={{ color: 'var(--accent-gold)', marginBottom: '16px', fontSize: '16px' }}>Customer Support</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#faq" style={{ color: 'var(--text-secondary)' }}>FAQ</a></li>
            <li><a href="#shipping" style={{ color: 'var(--text-secondary)' }}>Shipping & Returns</a></li>
            <li><a href="#contact" style={{ color: 'var(--text-secondary)' }}>Contact Us</a></li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div>
          <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '16px' }}>Join the Club</h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
            Subscribe to receive priority releases, custom drops, and updates.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input type="email" placeholder="Your email address" className="form-input" style={{ fontSize: '14px' }} />
            <button className="btn-primary" style={{ padding: '0 16px', fontSize: '14px' }}>Submit</button>
          </div>
        </div>
      </div>

      <div className="container" style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        fontSize: '12px',
        color: 'var(--text-muted)'
      }}>
        <p>&copy; {new Date().getFullYear()} AURA Inc. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#privacy" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
          <a href="#terms" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
