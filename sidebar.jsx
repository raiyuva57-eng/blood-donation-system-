import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt, FaUsers, FaUserInjured, FaHospital, FaTint,
  FaClipboardList, FaChartBar, FaFileAlt, FaUserCircle, FaCog,
  FaHistory, FaSearch, FaCertificate
} from 'react-icons/fa';

const navConfig = {
  admin: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { to: '/admin/donors', label: 'Donors', icon: <FaUsers /> },
    { to: '/admin/patients', label: 'Patients', icon: <FaUserInjured /> },
    { to: '/admin/hospitals', label: 'Hospitals', icon: <FaHospital /> },
    { to: '/admin/stock', label: 'Blood Stock', icon: <FaTint /> },
    { to: '/admin/requests', label: 'Blood Requests', icon: <FaClipboardList /> },
    { to: '/admin/analytics', label: 'Analytics', icon: <FaChartBar /> },
    { to: '/admin/reports', label: 'Reports', icon: <FaFileAlt /> },
    { to: '/admin/settings', label: 'Settings', icon: <FaCog /> }
  ],
  donor: [
    { to: '/donor/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { to: '/donor/requests', label: 'Blood Requests', icon: <FaClipboardList /> },
    { to: '/donor/history', label: 'Donation History', icon: <FaHistory /> },
    { to: '/donor/certificate', label: 'Certificates', icon: <FaCertificate /> },
    { to: '/donor/profile', label: 'Profile', icon: <FaUserCircle /> }
  ],
  patient: [
    { to: '/patient/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { to: '/patient/search', label: 'Search Blood', icon: <FaSearch /> },
    { to: '/patient/requests', label: 'My Requests', icon: <FaClipboardList /> },
    { to: '/patient/profile', label: 'Profile', icon: <FaUserCircle /> }
  ],
  hospital: [
    { to: '/hospital/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { to: '/hospital/stock', label: 'Blood Inventory', icon: <FaTint /> },
    { to: '/hospital/requests', label: 'Verify Requests', icon: <FaClipboardList /> },
    { to: '/hospital/profile', label: 'Profile', icon: <FaUserCircle /> }
  ]
};

const Sidebar = ({ role, isOpen }) => {
  const items = navConfig[role] || [];

  return (
    <aside className={`bd-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="p-3 border-bottom">
        <h5 className="fw-bold text-danger mb-0 d-flex align-items-center gap-2">
          <FaTint /> BloodCare
        </h5>
      </div>
      <nav className="d-flex flex-column py-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.icon} {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;