import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useToast } from '../components/useToast';
import { addFavourite, getCars } from '../api/auth';
import './CarShowcase.css';

const categories = ['All', 'Electric', 'Sedan', 'SUV', 'AMG'];

const specs = [
  { icon: 'bolt', label: 'Power', key: 'power' },
  { icon: 'speed', label: '0–60 mph', key: 'acc' },
  { icon: 'ev_station', label: 'Range', key: 'range' },
];

const CarShowcase = () => {
  const [filter, setFilter] = useState('All');
  const [allCars, setAllCars] = useState([]);
  const [active, setActive] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const toast = useToast();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const cars = await getCars();
        setAllCars(cars);
        if (cars.length > 0) setActive(cars[0]);
      } catch {
        toast.error('Failed to load cars from backend');
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, [toast]);

  const handleSaveCar = async (car) => {
    if (!isAuthenticated) {
      toast.info('Sign in to save vehicles to your garage');
      return;
    }
    try {
      await addFavourite({
        carId: car.id,
        carName: car.name,
        carPrice: car.price,
        carImage: car.image,
      });
      toast.success(`${car.name} saved to Garage`);
    } catch {
      toast.error('Failed to save vehicle');
    }
  };

  const filtered = filter === 'All' ? allCars : allCars.filter((c) => c.category === filter);

  if (loading || !active) {
    return <div className="showcase-page" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh'}}>Loading models...</div>;
  }

  return (
    <div className="showcase-page">
      {/* Hero spotlight */}
      <div
        className="showcase-hero"
        style={{ backgroundImage: `linear-gradient(to right, rgba(14,14,14,0.95) 40%, transparent 100%), url(${active.image})` }}
      >
        <div className="showcase-hero-content">
          <p className="eyebrow">{active.category}</p>
          <h1>{active.name}</h1>
          <p className="showcase-tagline">{active.tagline}</p>
          <div className="showcase-specs-row">
            {specs.map((s) => (
              <div key={s.key} className="showcase-spec">
                <span className="material-symbols-outlined">{s.icon}</span>
                <div>
                  <strong>{active[s.key]}</strong>
                  <span>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="showcase-hero-cta">
            <span className="showcase-price">Starting at {active.price}</span>
            <button className="btn primary">Configure</button>
            <Link to="/test-drive" className="btn secondary">Book Test Drive</Link>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="showcase-filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`showcase-filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Model grid */}
      <div className="showcase-grid">
        {filtered.map((car) => (
          <article
            key={car.id}
            className={`showcase-card ${active.id === car.id ? 'selected' : ''}`}
            onClick={() => setActive(car)}
            style={{ position: 'relative' }}
          >
            <div className="showcase-card-img" style={{ backgroundImage: `url(${car.image})` }}>
              <span className="showcase-card-badge">{car.category}</span>
            </div>
            <button 
              className="dash-saved-btn material-symbols-outlined" 
              style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 5, background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', padding: '0.5rem', color: 'white', cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                handleSaveCar(car);
              }}
              title="Save to Garage"
            >
              favorite_border
            </button>
            <div className="showcase-card-body">
              <h3>{car.name}</h3>
              <p>Starting at {car.price}</p>
              <span className="showcase-card-arrow material-symbols-outlined">east</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default CarShowcase;
