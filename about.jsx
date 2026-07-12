import { FaTint, FaBullseye, FaUsers } from 'react-icons/fa';

const About = () => (
  <div className="container py-5">
    <h2 className="fw-bold mb-4 d-flex align-items-center gap-2"><FaTint className="text-danger" /> About BloodCare</h2>
    <p className="text-secondary fs-5 mb-4" style={{ maxWidth: 720 }}>
      BloodCare is a Smart Blood Donation Management System built to close the gap between blood donors and patients in need.
      By connecting donors, patients, hospitals, and blood banks on a single platform, we make it faster and easier to find
      the right blood, at the right time, in the right place.
    </p>
    <div className="row g-4 mt-3">
      <div className="col-md-6">
        <div className="bd-card p-4 h-100">
          <FaBullseye className="text-danger mb-2" size={28} />
          <h5 className="fw-bold">Our Mission</h5>
          <p className="text-secondary mb-0">To ensure no patient ever struggles to find compatible blood in an emergency, by making inventory and donor availability transparent and real-time.</p>
        </div>
      </div>
      <div className="col-md-6">
        <div className="bd-card p-4 h-100">
          <FaUsers className="text-danger mb-2" size={28} />
          <h5 className="fw-bold">Who We Serve</h5>
          <p className="text-secondary mb-0">Individual donors, patients and their families, hospitals managing inventory, and blood banks coordinating supply across cities.</p>
        </div>
      </div>
    </div>
  </div>
);

export default About;