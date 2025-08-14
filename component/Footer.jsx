import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        background: 'linear-gradient(90deg, #e0f7fa 0%, #b2ebf2 100%)',
        color: '#222',
        textAlign: 'center',
        padding: '2.2rem 0 1.2rem 0',
        width: '100%',
        marginTop: '2.5rem',
        borderRadius: '1.5rem 1.5rem 0 0',
        boxShadow: '0 -4px 24px rgba(0,173,247,0.09)',
        fontSize: '1.08rem',
      }}
    >
      <p style={{ fontWeight: 500, marginBottom: 8 }}>
        &copy; {new Date().getFullYear()} Kareem Abdelazem. All rights reserved.
      </p>
      <p style={{ marginBottom: 8 }}>
        If you want to know about us More{' '}
        <Link to="/AboutUs" style={{ color: '#00adf7', fontWeight: 500 }}>click here</Link> and For inquiries, please{' '}
        <Link to="/Contact" style={{ color: '#00adf7', fontWeight: 500 }}>contact us</Link>.
      </p>
      <p style={{ marginBottom: 8 }}>Follow us on social media for the latest updates.</p>
      <div
        style={{
          fontSize: '1.7rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '1.5rem',
          marginTop: '0.5rem',
        }}
      >
        <a
          href="https://www.facebook.com/share/18yV6LyMWe/?mibextid=wwXIfr"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#1877f2', transition: 'color 0.2s' }}
        >
          <i className="fab fa-facebook"></i>
        </a>
        <a
          href="https://www.instagram.com/karimabdelazym?igsh=bTB1M3Rka2kycmpo&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#e4405f', transition: 'color 0.2s' }}
        >
          <i className="fab fa-instagram"></i>
        </a>
        <a
          href="https://github.com/Karimabdelazem"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#222', transition: 'color 0.2s' }}
        >
          <i className="fab fa-github"></i>
        </a>
      </div>
	</footer>
  );
}
