import { Link } from 'react-router-dom';
import { FaTint, FaHandHoldingHeart, FaSearch, FaHospital, FaUserPlus, FaChartLine } from 'react-icons/fa';

const Landing = () => (
  <div>
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-danger d-flex align-items-center gap-2" to="/"><FaTint /> BloodCare</Link>
        <div className="d-flex gap-2">
          <Link to="/about" className="btn btn-light">About</Link>
          <Link to="/contact" className="btn btn-light">Contact</Link>
          <Link to="/login" className="btn btn-outline-danger">Login</Link>
          <Link to="/register" className="btn bd-btn-primary">Register</Link>
        </div>
      </div>
    </nav>

    <section className="py-5" style={{ background: 'linear-gradient(135deg, #fee2e2, #fff)' }}>
      <div className="container text-center py-5">
        <h1 className="display-4 fw-bold mb-3">Every Drop Counts. <span className="text-danger">Save a Life Today.</span></h1>
        <p className="fs-5 text-secondary mb-4 mx-auto" style={{ maxWidth: 600 }}>
          A smart platform connecting donors, patients, hospitals, and blood banks — making blood donation faster, safer, and more accessible.
        </p>
        <div className="d-flex gap-3 justify-content-center">
          <Link to="/register" className="btn bd-btn-primary btn-lg d-flex align-items-center gap-2"><FaUserPlus /> Become a Donor</Link>
          <Link to="/register" className="btn btn-outline-danger btn-lg d-flex align-items-center gap-2"><FaSearch /> Find Blood</Link>
        </div>
      </div>
    </section>

    <section className="container py-5">
      <div className="row g-4">
        <div className="col-md-4">
          <div className="bd-card p-4 h-100 text-center">
            <FaHandHoldingHeart size={40} className="text-danger mb-3" />
            <h5 className="fw-bold">For Donors</h5>
            <p className="text-secondary">Register, track your availability, and get matched with patients who need your blood type.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="bd-card p-4 h-100 text-center">
            <FaSearch size={40} className="text-danger mb-3" />
            <h5 className="fw-bold">For Patients</h5>
            <p className="text-secondary">Search live blood availability by group and city, and send verified requests in seconds.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="bd-card p-4 h-100 text-center">
            <FaHospital size={40} className="text-danger mb-3" />
            <h5 className="fw-bold">For Hospitals</h5>
            <p className="text-secondary">Manage inventory, verify requests, and coordinate emergency approvals from one dashboard.</p>
          </div>
        </div>
      </div>
    </section>

    <footer className="bg-dark text-white text-center py-4 mt-5">
      <p className="mb-0">© 2026 BloodCare — Smart Blood Donation Management System</p>
    </footer>
  </div>
);

export default Landing;