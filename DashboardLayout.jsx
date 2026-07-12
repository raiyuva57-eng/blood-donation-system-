import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

// Shared shell used by AdminLayout, DonorLayout, PatientLayout, HospitalLayout
const DashboardLayout = ({ role, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex">
      <Sidebar role={role} isOpen={sidebarOpen} />
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <Topbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
        <main className="p-3 p-md-4">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;