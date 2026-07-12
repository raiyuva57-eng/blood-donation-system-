import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="d-flex flex-column align-items-center justify-content-center text-center" style={{ minHeight: '100vh' }}>
    <h1 className="display-1 fw-bold text-danger">404</h1>
    <p className="fs-5 text-secondary mb-4">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn bd-btn-primary px-4">Back to Home</Link>
  </div>
);

export default NotFound;