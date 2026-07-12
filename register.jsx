import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaPhone } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../layouts/AuthLayout';
import Alert from '../components/Alert';
import { isValidEmail, isValidPhone, isStrongEnough } from '../utils/validators';
import { BLOOD_GROUPS } from '../utils/constants';

const ROLE_TABS = [
  { value: 'donor', label: 'Donor' },
  { value: 'patient', label: 'Patient' },
  { value: 'hospital', label: 'Hospital' }
];

const initialForm = {
  full_name: '', email: '', password: '', phone: '', role: 'donor',
  address: '', city: '', state: '', pincode: '',
  // donor
  blood_group: '', date_of_birth: '', gender: '', weight: '',
  // patient
  blood_group_needed: '', medical_condition: '',
  // hospital
  hospital_name: '', license_number: '', hospital_type: 'private'
};

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.full_name.trim()) errs.full_name = 'Full name is required';
    if (!isValidEmail(form.email)) errs.email = 'Enter a valid email address';
    if (!isStrongEnough(form.password)) errs.password = 'Password must be at least 6 characters';
    if (!isValidPhone(form.phone)) errs.phone = 'Phone must be a 10-digit number';

    if (form.role === 'donor') {
      if (!form.blood_group) errs.blood_group = 'Blood group is required';
      if (!form.date_of_birth) errs.date_of_birth = 'Date of birth is required';
      if (!form.gender) errs.gender = 'Gender is required';
    }
    if (form.role === 'patient') {
      if (!form.blood_group_needed) errs.blood_group_needed = 'Blood group needed is required';
    }
    if (form.role === 'hospital') {
      if (!form.hospital_name.trim()) errs.hospital_name = 'Hospital name is required';
      if (!form.license_number.trim()) errs.license_number = 'License number is required';
      if (!form.address.trim()) errs.address = 'Address is required';
      if (!form.city.trim()) errs.city = 'City is required';
      if (!form.state.trim()) errs.state = 'State is required';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const user = await register(form);
      navigate(`/${user.role}/dashboard`);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join as a donor, patient, or hospital">
      <Alert type="danger" message={serverError} onClose={() => setServerError('')} />

      {/* Role tabs */}
      <div className="btn-group w-100 mb-4" role="group">
        {ROLE_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={`btn ${form.role === tab.value ? 'bd-btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setForm({ ...initialForm, role: tab.value })}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Common fields */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <div className="input-group">
            <span className="input-group-text bg-white"><FaUser className="text-secondary" /></span>
            <input className={`form-control ${errors.full_name ? 'is-invalid' : ''}`} value={form.full_name} onChange={update('full_name')} />
          </div>
          {errors.full_name && <div className="text-danger small mt-1">{errors.full_name}</div>}
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Email</label>
            <div className="input-group">
              <span className="input-group-text bg-white"><FaEnvelope className="text-secondary" /></span>
              <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} value={form.email} onChange={update('email')} />
            </div>
            {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Phone</label>
            <div className="input-group">
              <span className="input-group-text bg-white"><FaPhone className="text-secondary" /></span>
              <input className={`form-control ${errors.phone ? 'is-invalid' : ''}`} value={form.phone} onChange={update('phone')} maxLength={10} />
            </div>
            {errors.phone && <div className="text-danger small mt-1">{errors.phone}</div>}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group">
            <span className="input-group-text bg-white"><FaLock className="text-secondary" /></span>
            <input type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} value={form.password} onChange={update('password')} />
          </div>
          {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">City</label>
            <input className="form-control" value={form.city} onChange={update('city')} />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">State</label>
            <input className="form-control" value={form.state} onChange={update('state')} />
          </div>
        </div>

        {/* Donor-specific fields */}
        {form.role === 'donor' && (
          <>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Blood Group</label>
                <select className={`form-select ${errors.blood_group ? 'is-invalid' : ''}`} value={form.blood_group} onChange={update('blood_group')}>
                  <option value="">Select</option>
                  {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
                {errors.blood_group && <div className="text-danger small mt-1">{errors.blood_group}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Gender</label>
                <select className={`form-select ${errors.gender ? 'is-invalid' : ''}`} value={form.gender} onChange={update('gender')}>
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && <div className="text-danger small mt-1">{errors.gender}</div>}
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Date of Birth</label>
                <input type="date" className={`form-control ${errors.date_of_birth ? 'is-invalid' : ''}`} value={form.date_of_birth} onChange={update('date_of_birth')} />
                {errors.date_of_birth && <div className="text-danger small mt-1">{errors.date_of_birth}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Weight (kg) — optional</label>
                <input type="number" className="form-control" value={form.weight} onChange={update('weight')} />
              </div>
            </div>
          </>
        )}

        {/* Patient-specific fields */}
        {form.role === 'patient' && (
          <>
            <div className="mb-3">
              <label className="form-label">Blood Group Needed</label>
              <select className={`form-select ${errors.blood_group_needed ? 'is-invalid' : ''}`} value={form.blood_group_needed} onChange={update('blood_group_needed')}>
                <option value="">Select</option>
                {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
              </select>
              {errors.blood_group_needed && <div className="text-danger small mt-1">{errors.blood_group_needed}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">Medical Condition — optional</label>
              <textarea className="form-control" rows={2} value={form.medical_condition} onChange={update('medical_condition')} />
            </div>
          </>
        )}

        {/* Hospital-specific fields */}
        {form.role === 'hospital' && (
          <>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Hospital Name</label>
                <input className={`form-control ${errors.hospital_name ? 'is-invalid' : ''}`} value={form.hospital_name} onChange={update('hospital_name')} />
                {errors.hospital_name && <div className="text-danger small mt-1">{errors.hospital_name}</div>}
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">License Number</label>
                <input className={`form-control ${errors.license_number ? 'is-invalid' : ''}`} value={form.license_number} onChange={update('license_number')} />
                {errors.license_number && <div className="text-danger small mt-1">{errors.license_number}</div>}
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Hospital Type</label>
              <select className="form-select" value={form.hospital_type} onChange={update('hospital_type')}>
                <option value="private">Private</option>
                <option value="government">Government</option>
                <option value="trust">Trust</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <input className={`form-control ${errors.address ? 'is-invalid' : ''}`} value={form.address} onChange={update('address')} />
              {errors.address && <div className="text-danger small mt-1">{errors.address}</div>}
            </div>
          </>
        )}

        <button type="submit" className="btn bd-btn-primary w-100 py-2 fw-semibold mt-2" disabled={loading}>
          {loading ? (
            <span className="spinner-border spinner-border-sm me-2" />
          ) : null}
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="text-center mt-4 mb-0">
        Already have an account? <Link to="/login" className="text-danger fw-semibold">Login</Link>
      </p>
    </AuthLayout>
  );
};

export default Register;