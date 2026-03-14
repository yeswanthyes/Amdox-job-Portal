import { AmdoxIcon } from './Logo';

export default function Footer() {
  const links = [
    'About', 'Accessibility', 'Help Center', 'Privacy & Terms',
    'Ad Choices', 'Advertising', 'Business Services', 'Get the LinkedIn app',
    'More'
  ];

  return (
    <footer className="li-footer">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
        <AmdoxIcon size={22} />
        <span style={{ fontSize: 13, color: '#1B2D45', fontWeight: 700 }}>Amdox</span>
      </div>
      <div className="li-footer-links">
        {links.map(link => (
          <a key={link} href="#">{link}</a>
        ))}
      </div>
      <p>Amdox Job Portal Corporation © {new Date().getFullYear()}</p>
    </footer>
  );
}
