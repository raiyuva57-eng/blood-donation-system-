import { useState } from 'react';
import authService from '../services/authService';
import { useTheme } from '../context/ThemeContext';
import Alert from '../components/Alert';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const [form, setForm] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (form.new_password !== form.confirm_password) {
      setMessage({ type: 'danger', text: 'New passwords do not match' });
      return;
    }
    if (form.new_password.length < 6) {
      setMessage({ type: 'danger', text: 'New password must be at least 6 characters' });
      return;
    }

    setSaving(true);
    try {
      await authService.changePassword({ current_password: form.current_password, new_password: form.new_password });
      setMessage({ type: 'success', text: 'Password changed successfully' });
      setForm({ current_password: '', new_password: '', confirm_password: '' });
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Failed to change password' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 640 }}>
      <h3 className="fw-bold mb-4">Settings</h3>

      <div className="bd-card p-4 mb-4">
        <h6 className="fw-bold mb-3">Appearance</h6>
        <div className="d-flex align-items-center justify-content-between">
          <span>Dark Mode</span>
          <div className="form-check form-switch">
            <input className="form-check-input" type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} style={{ width: 42, height: 22 }} />
          </div>
        </div>
      </div>

      <div className="bd-card p-4">
        <h6 className="fw-bold mb-3">Change Password</h6>
        <Alert type={message.type} message={message.text} onClose={() => setMessage({ type: '', text: '' })} />
        <form onSubmit={handleChangePassword}>
          <div className="mb-3">
            <label className="form-label">Current Password</label>
            <input type="password" className="form-control" value={form.current_password} onChange={(e) => setForm({ ...form, current_password: e.target.value })} required />
          </div>
          <div className="mb-3">
            <label className="form-label">New Password</label>
            <input type="password" className="form-control" value={form.new_password} onChange={(e) => setForm({ ...form, new_password: e.target.value })} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Confirm New Password</label>
            <input type="password" className="form-control" value={form.confirm_password} onChange={(e) => setForm({ ...form, confirm_password: e.target.value })} required />
          </div>
          <button type="submit" className="btn bd-btn-primary" disabled={saving}>
            {saving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;