import { useState, useEffect } from 'react';
import './TestDriveBooking.css';
import { bookTestDrive, getCars, getDealers } from '../api/auth';
import { useToast } from '../components/useToast';

const STEPS = ['Model', 'Dealer & Date', 'Contact'];

const TestDriveBooking = () => {
  const [step, setStep] = useState(0);
  const [models, setModels] = useState([]);
  const [dealers, setDealers] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [selected, setSelected] = useState({ model: null, color: 'Manufaktur Alpine Grey Solid', dealer: null, date: '', time: '' });
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', consent: false });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [carsData, dealersData] = await Promise.all([
          getCars(),
          getDealers()
        ]);
        setModels(carsData);
        setDealers(dealersData);
      } catch {
        toast.error('Failed to load models and dealers');
      } finally {
        setPageLoading(false);
      }
    };
    fetchInitialData();
  }, [toast]);

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await bookTestDrive({
        modelId: selected.model.id,
        modelName: selected.model.name,
        dealerId: selected.dealer.id,
        dealerName: selected.dealer.name,
        date: selected.date,
        time: selected.time,
        color: selected.color,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
      });
      setSubmitted(true);
      toast.success('Test drive booked successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to book test drive');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="tdb-success">
        <span className="material-symbols-outlined tdb-success-icon">check_circle</span>
        <h2>Test Drive Confirmed</h2>
        <p>A Mercedes-Benz concierge representative will contact you shortly to confirm your appointment.</p>
        <p className="tdb-success-detail">
          {selected.model?.name} · {selected.dealer?.name}
        </p>
      </div>
    );
  }

  if (pageLoading) {
    return <div className="tdb-page" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh'}}>Loading booking portal...</div>;
  }

  return (
    <div className="tdb-page">
      {/* Hero */}
      <div className="tdb-hero">
        <p className="eyebrow">Exclusive Experience</p>
        <h1>Book Your Test Drive</h1>
        <p className="tdb-hero-sub">
          Experience the synthesis of luxury and performance. Choose your model for the ultimate driving engagement.
        </p>
      </div>

      {/* Stepper */}
      <div className="tdb-stepper">
        {STEPS.map((label, i) => (
          <div key={label} className={`tdb-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <div className="tdb-step-circle">{i < step ? '✓' : i + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="tdb-content">
        {/* STEP 0 — Model selection */}
        {step === 0 && (
          <div className="tdb-section">
            <h2 className="tdb-section-title">Select Your Model</h2>
            <div className="tdb-model-grid">
              {models.map((m) => (
                <button
                  key={m.id}
                  className={`tdb-model-card ${selected.model?.id === m.id ? 'selected' : ''}`}
                  onClick={() => setSelected((p) => ({ ...p, model: m }))}
                >
                  <div className="tdb-model-img" style={{ backgroundImage: `url(${m.image})` }} />
                  <div className="tdb-model-info">
                    <span className="tdb-model-label">{m.category}</span>
                    <strong>{m.name}</strong>
                  </div>
                  {selected.model?.id === m.id && (
                    <span className="tdb-checkmark material-symbols-outlined">check_circle</span>
                  )}
                </button>
              ))}
            </div>

            {/* Config summary */}
            <div className="tdb-config-card">
              <h3>Selected Configuration</h3>
              <div className="tdb-config-rows">
                <div className="tdb-config-row"><span>Model</span><strong>{selected.model?.name ?? '—'}</strong></div>
                <div className="tdb-config-row"><span>Colour</span><strong>{selected.color}</strong></div>
                <div className="tdb-config-row"><span>Dealer</span><strong>{selected.dealer?.name ?? 'Not selected'}</strong></div>
                <div className="tdb-config-row"><span>Schedule</span><strong>{selected.date && selected.time ? `${selected.date} · ${selected.time}` : 'Not selected'}</strong></div>
              </div>
              <p className="tdb-config-note">Subject to availability and driver requirements.</p>
            </div>

            {/* Concierge */}
            <div className="tdb-concierge">
              <span className="material-symbols-outlined">support_agent</span>
              <div>
                <h4>Personal Concierge</h4>
                <p>Need help with your selection?</p>
              </div>
              <button className="btn secondary">Contact Us</button>
            </div>

            <div className="tdb-nav">
              <button className="btn primary" disabled={!selected.model} onClick={() => setStep(1)}>
                Continue
              </button>
            </div>
          </div>
        )}

        {/* STEP 1 — Dealer & Date */}
        {step === 1 && (
          <div className="tdb-section">
            <h2 className="tdb-section-title">Locate Your Partner</h2>
            <p className="tdb-section-sub">Find the Mercedes-Benz Center nearest to you for a seamless testing experience.</p>
            <div className="tdb-dealer-list">
              {dealers.map((d) => (
                <button
                  key={d.id}
                  className={`tdb-dealer-card ${selected.dealer?.id === d.id ? 'selected' : ''}`}
                  onClick={() => setSelected((p) => ({ ...p, dealer: d }))}
                >
                  <span className="material-symbols-outlined tdb-dealer-icon">location_on</span>
                  <div>
                    <strong>{d.name}</strong>
                    <p>{d.address}</p>
                  </div>
                  {selected.dealer?.id === d.id && (
                    <span className="tdb-checkmark material-symbols-outlined">check_circle</span>
                  )}
                </button>
              ))}
            </div>

            <div className="tdb-datetime-row">
              <label className="tdb-field">
                Preferred Date
                <input
                  type="date"
                  value={selected.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelected((p) => ({ ...p, date: e.target.value }))}
                />
              </label>
              <label className="tdb-field">
                Preferred Time
                <select value={selected.time} onChange={(e) => setSelected((p) => ({ ...p, time: e.target.value }))}>
                  <option value="">Select time</option>
                  {['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="tdb-nav">
              <button className="btn secondary" onClick={() => setStep(0)}>Back</button>
              <button className="btn primary" disabled={!selected.dealer || !selected.date || !selected.time} onClick={() => setStep(2)}>
                Continue
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 — Contact */}
        {step === 2 && (
          <div className="tdb-section">
            <h2 className="tdb-section-title">Contact Details</h2>
            <p className="tdb-section-sub">Finalize your experience. A representative will contact you to confirm the appointment.</p>
            <form className="tdb-contact-form" onSubmit={handleSubmit}>
              <div className="tdb-form-row">
                <label className="tdb-field">
                  First Name
                  <input name="firstName" type="text" value={form.firstName} onChange={handleFormChange} required />
                </label>
                <label className="tdb-field">
                  Last Name
                  <input name="lastName" type="text" value={form.lastName} onChange={handleFormChange} required />
                </label>
              </div>
              <label className="tdb-field">
                Email Address
                <input name="email" type="email" value={form.email} onChange={handleFormChange} required />
              </label>
              <label className="tdb-field">
                Phone Number
                <input name="phone" type="tel" value={form.phone} onChange={handleFormChange} required />
              </label>

              {/* Booking summary */}
              <div className="tdb-summary-box">
                <h4>Booking Summary</h4>
                <div className="tdb-config-rows">
                  <div className="tdb-config-row"><span>Model</span><strong>{selected.model?.name}</strong></div>
                  <div className="tdb-config-row"><span>Dealer</span><strong>{selected.dealer?.name}</strong></div>
                  <div className="tdb-config-row"><span>Date & Time</span><strong>{selected.date} at {selected.time}</strong></div>
                </div>
              </div>

              <label className="tdb-consent">
                <input name="consent" type="checkbox" checked={form.consent} onChange={handleFormChange} required />
                <span>
                  I consent to Mercedes-Benz processing my personal data for the purpose of booking the test drive and
                  receiving marketing communications. I understand I can revoke this at any time.{' '}
                  <a href="#privacy">Privacy Policy</a>
                </span>
              </label>

              <div className="tdb-nav">
                <button type="button" className="btn secondary" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="btn primary" disabled={loading}>
                  {loading ? 'Confirming...' : 'Confirm Test Drive'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestDriveBooking;
