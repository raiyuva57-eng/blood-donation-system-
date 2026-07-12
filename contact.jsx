import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import Alert from '../components/Alert';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wired for a future POST /api/contact — not part of the original API list,
    // so this currently just confirms locally rather than faking a network call.
    setMessage({ type: 'success', text: 'Thanks for reaching out! (Backend contact endpoint can be added if needed.)' });
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Contact Us</h2>
      <div className="row g-4">
        <div className="col-md-5">
          <div className="bd-card p-4">
            <p className="d-flex align-items-center gap-2 mb-3"><FaEnvelope className="text-danger" /> support@bloodcare.com</p>
            <p className="d-flex align-items-center gap-2 mb-3"><FaPhone className="text-danger" /> +91 98765 43210</p>
            <p className="d-flex align-items-center gap-2 mb-0"><FaMapMarkerAlt className="text-danger" /> 123 Main Street, Mumbai, India</p>
          </div>
        </div>
        <div className="col-md-7">
          <div className="bd-card p-4">
            <Alert type={message.type} message={message.text} onClose={() => setMessage({ type: '', text: '' })} />
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input className="form-control" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <button type="submit" className="btn bd-btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;