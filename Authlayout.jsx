import { FaTint } from 'react-icons/fa';

// Wraps Login/Register with a shared branded panel
const AuthLayout = ({ children, title, subtitle }) => (
  <div className="d-flex" style={{ minHeight: '100vh' }}>
    <div
      className="d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5"
      style={{ width: '45%', background: 'linear-gradient(135deg, #b91c1c, #7f1d1d)' }}
    >
      <FaTint size={64} className="mb-4" />
      <h2 className="fw-bold text-center">Smart Blood Donation Management System</h2>
      <p className="text-center opacity-75 mt-3">
        Connecting donors, patients, and hospitals to save lives — one donation at a time.
      </p>
    </div>
    <div className="flex-grow-1 d-flex align-items-center justify-content-center p-4">
      <div style={{ width: '100%', maxWidth: 440 }}>
        <h3 className="fw-bold mb-1">{title}</h3>
        {subtitle && <p className="text-secondary mb-4">{subtitle}</p>}
        {children}
      </div>
    </div>
  </div>
);

export default AuthLayout;