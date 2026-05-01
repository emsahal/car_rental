import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getMyTestDrives, getMyFavourites, getProfile, updateProfile, changePassword } from '../api/auth';
import { useToast } from '../components/useToast';
import './Dashboard.css';

const navItems = [
  { icon: 'dashboard', label: 'Dashboard', id: 'dashboard' },
  { icon: 'directions_car', label: 'My Garage', id: 'garage' },
  { icon: 'event_available', label: 'Reservations', id: 'reservations' },
  { icon: 'settings', label: 'Settings', id: 'settings' },
];

const UserDashboard = () => {
  const [activeNav, setActiveNav] = useState('dashboard');
  const { user } = useAuth();
  const [testDrives, setTestDrives] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [drivesRes, favsRes, profileRes] = await Promise.all([
          getMyTestDrives(),
          getMyFavourites(),
          getProfile()
        ]);
        setTestDrives(drivesRes);
        setFavourites(favsRes);
        setProfile({ name: profileRes.name, email: profileRes.email });
      } catch {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [toast]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(profile);
      toast.success('Profile updated');
    } catch {
      toast.error('Failed to update profile');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    try {
      await changePassword(passwordForm);
      toast.success('Password changed successfully');
      setPasswordForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.message || 'Failed to change password');
    }
  };

  if (loading) return <div className="dash-layout"><main className="dash-main">Loading...</main></div>;

  return (
    <div className="dash-layout">
      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-profile">
          <div className="dash-avatar">{user?.name?.charAt(0).toUpperCase() || 'M'}</div>
          <div>
            <strong>{user?.name || 'Member Access'}</strong>
            <span className="dash-tier">Elite Tier</span>
          </div>
        </div>
        <nav className="dash-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`dash-nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="dash-main">
        {activeNav === 'dashboard' && (
          <>
            {/* Greeting */}
            <div className="dash-greeting">
              <div>
                <h2>Good Morning, {user?.name?.split(' ')[0] || 'Member'}</h2>
                <p>Welcome to your personal Mercedes-Benz digital environment.</p>
              </div>
              <div className="dash-weather">
                <span className="material-symbols-outlined">wb_sunny</span>
                <div>
                  <strong>Stuttgart, 18°C</strong>
                  <span>Local Weather</span>
                </div>
              </div>
            </div>

            <div className="dash-cards-row">
              {/* Box: Test Drives */}
              <section className="dash-card">
                <h3 className="dash-card-title">Recent Test Drives</h3>
                {testDrives.slice(0, 2).length === 0 && <p style={{color: 'var(--muted)', fontSize: '0.85rem'}}>No test drives booked.</p>}
                {testDrives.slice(0, 2).map((td) => (
                  <div key={td.id} className="dash-booking-item">
                    <span className="material-symbols-outlined dash-booking-icon">directions_car</span>
                    <div>
                      <strong>{td.modelName}</strong>
                      <p>{td.date} · {td.time}</p>
                    </div>
                    <span className={`dash-badge ${td.status === 'confirmed' ? 'progress' : 'upcoming'}`}>
                      {td.status}
                    </span>
                  </div>
                ))}
                {testDrives.length > 2 && (
                  <button className="btn secondary" onClick={() => setActiveNav('reservations')} style={{marginTop: '1rem', width: '100%'}}>View All</button>
                )}
              </section>

              {/* Box: Saved Cars */}
              <section className="dash-card">
                <h3 className="dash-card-title">Saved Vehicles</h3>
                {favourites.slice(0, 2).length === 0 && <p style={{color: 'var(--muted)', fontSize: '0.85rem'}}>No saved vehicles.</p>}
                {favourites.slice(0, 2).map((fav) => (
                  <div key={fav.id} className="dash-booking-item">
                    <span className="material-symbols-outlined dash-booking-icon" style={{color: 'gold'}}>star</span>
                    <div>
                      <strong>{fav.carName}</strong>
                      <p>{fav.carPrice}</p>
                    </div>
                  </div>
                ))}
                 {favourites.length > 2 && (
                  <button className="btn secondary" onClick={() => setActiveNav('garage')} style={{marginTop: '1rem', width: '100%'}}>View All</button>
                )}
              </section>
            </div>
            
             {/* AI Recommendation */}
             <section className="dash-card dash-ai-card" style={{marginTop: '1rem'}}>
              <p className="eyebrow">AI Recommendations</p>
              <h3>Tailored for your profile</h3>
              <div
                className="dash-ai-img"
                style={{ backgroundImage: `url(https://lh3.googleusercontent.com/aida-public/AB6AXuChEiV_wJl6RZ5lNEJZrvuV0OR65bRzRevb75pJVPnFsOPo3Y_7Pw8Fhujri57BKCLxR7kxhFTEq5q_mNsab5hlspxjTdzs827yp-p_1KYg_njN9hfRcPyuUcoxlbp2h5rtC2iq99l7tfZx0dyvMryqrafD9Xr5O0Psk94VanSaE31AcqQAu7cJfN-U-U4ikwbo_U8WprsWcXmltKwXws7kSwoPqifPjTLv5yYVnc2mxHLM3AZ7f8493H8oLsMEW9WqMOLOvcNc9K0)` }}
              />
              <h4>The New Mercedes-AMG SL</h4>
              <p>Experience the perfect synthesis of luxury and performance. Available for private viewing in Stuttgart.</p>
              <Link to="/models" className="btn primary">Explore Models</Link>
            </section>
          </>
        )}

        {activeNav === 'garage' && (
          <section className="dash-saved" style={{minHeight: '60vh'}}>
             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
                <h3 className="dash-card-title" style={{fontSize: '1.2rem', margin: 0}}>My Garage (Saved Cars)</h3>
                <Link to="/models" className="btn secondary">Browse Models</Link>
             </div>
            {favourites.length === 0 ? (
                <div style={{textAlign: 'center', padding: '3rem', color: 'var(--muted)'}}>
                    <span className="material-symbols-outlined" style={{fontSize: '3rem', marginBottom: '1rem'}}>directions_car</span>
                    <p>You haven't saved any vehicles yet.</p>
                </div>
            ) : (
                <div className="dash-saved-grid">
                {favourites.map((car) => (
                    <div key={car.id} className="dash-saved-card">
                    <div className="dash-saved-img" style={{ backgroundImage: `url(${car.carImage})` }} />
                    <div className="dash-saved-info">
                        <strong>{car.carName}</strong>
                        <span>Starting from {car.carPrice}</span>
                    </div>
                    </div>
                ))}
                </div>
            )}
          </section>
        )}

        {activeNav === 'reservations' && (
          <section className="dash-card" style={{minHeight: '60vh'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
                <h3 className="dash-card-title" style={{fontSize: '1.2rem', margin: 0}}>All Test Drives</h3>
                <Link to="/test-drive" className="btn secondary">Book New</Link>
             </div>
             {testDrives.length === 0 ? (
                <div style={{textAlign: 'center', padding: '3rem', color: 'var(--muted)'}}>
                    <span className="material-symbols-outlined" style={{fontSize: '3rem', marginBottom: '1rem'}}>calendar_today</span>
                    <p>You have no active or past reservations.</p>
                </div>
             ) : (
                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                    {testDrives.map(td => (
                       <div key={td.id} className="dash-booking-item" style={{background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px'}}>
                          <div style={{flex: 1}}>
                              <h4 style={{margin: '0 0 0.25rem', fontSize: '1rem'}}>{td.modelName}</h4>
                              <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--muted)'}}>
                                  <span className="material-symbols-outlined" style={{fontSize: '1rem', verticalAlign: 'text-bottom', marginRight: '4px'}}>location_on</span>
                                  {td.dealerName}
                              </p>
                          </div>
                          <div style={{textAlign: 'right'}}>
                              <strong style={{display: 'block', marginBottom: '0.25rem'}}>{td.date} at {td.time}</strong>
                              <span className={`dash-badge ${td.status === 'confirmed' ? 'progress' : 'upcoming'}`}>
                                {td.status}
                              </span>
                          </div>
                       </div> 
                    ))}
                </div>
             )}
          </section>
        )}

        {activeNav === 'settings' && (
           <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
             <section className="dash-card">
               <h3 className="dash-card-title" style={{fontSize: '1.1rem', marginBottom: '1rem'}}>Profile Information</h3>
               <form onSubmit={handleProfileUpdate} style={{display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px'}}>
                  <label className="auth-field">
                    Full Name
                    <input type="text" value={profile.name} onChange={(e) => setProfile(p => ({...p, name: e.target.value}))} required />
                  </label>
                  <label className="auth-field">
                    Email Address
                    <input type="email" value={profile.email} onChange={(e) => setProfile(p => ({...p, email: e.target.value}))} required />
                  </label>
                  <button type="submit" className="btn primary" style={{marginTop: '0.5rem'}}>Update Profile</button>
               </form>
             </section>

             <section className="dash-card">
               <h3 className="dash-card-title" style={{fontSize: '1.1rem', marginBottom: '1rem'}}>Change Password</h3>
               <form onSubmit={handlePasswordChange} style={{display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px'}}>
                  <label className="auth-field">
                    Current Password
                    <input type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm(p => ({...p, currentPassword: e.target.value}))} required />
                  </label>
                  <label className="auth-field">
                    New Password
                    <input type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm(p => ({...p, newPassword: e.target.value}))} required minLength={6} />
                  </label>
                  <button type="submit" className="btn secondary" style={{marginTop: '0.5rem'}}>Change Password</button>
               </form>
             </section>
           </div>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
