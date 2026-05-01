import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getFeaturedCars } from '../api/auth';

const innovationHighlights = [
  {
    icon: 'bolt',
    title: 'MBUX Hyperscreen',
    copy: '56-inch uninterrupted glass spanning the cockpit and adapting to every driver.',
  },
  {
    icon: 'auto_awesome',
    title: 'DRIVE PILOT',
    copy: 'Level 3 automation for relaxed highway journeys, reacting instantly to traffic.',
  },
  {
    icon: 'eco',
    title: 'Ambition 2039',
    copy: 'A blueprint for a carbon-neutral Mercedes-Benz fleet of new passenger cars.',
  },
  {
    icon: 'security',
    title: 'PRE-SAFE®',
    copy: 'Proactive safety that pre-tensions belts and adjusts braking before impact.',
  },
];

const aiSteps = [
  'Define your driving profile',
  'Select your design philosophy',
  'Receive the bespoke Mercedes-Benz selection',
];

const memberBenefits = [
  {
    title: 'Concierge Scheduling',
    copy: 'Instantly reserve test drives, private viewings, and factory tours—no waiting list.',
    icon: 'calendar_today',
  },
  {
    title: 'Priority Service',
    copy: 'Next-day maintenance slots, remote diagnostics, and a dedicated service valet.',
    icon: 'build_circle',
  },
  {
    title: 'Dealer Insights',
    copy: 'Access live inventory, market updates, and custom delivery timelines.',
    icon: 'insights',
  },
];

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const [featuredCars, setFeaturedCars] = useState([]);

  useEffect(() => {
    getFeaturedCars().then(setFeaturedCars).catch(() => {});
  }, []);

  return (
    <section className="landing-page replicate">
      <section className="hero-section">
        <div
          className="hero-image"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.9)), url(https://lh3.googleusercontent.com/aida-public/AB6AXuChEiV_wJl6RZ5lNEJZrvuV0OR65bRzRevb75pJVPnFsOPo3Y_7Pw8Fhujri57BKCLxR7kxhFTEq5q_mNsab5hlspxjTdzs827yp-p_1KYg_njN9hfRcPyuUcoxlbp2h5rtC2iq99l7tfZx0dyvMryqrafD9Xr5O0Psk94VanSaE31AcqQAu7cJfN-U-U4ikwbo_U8WprsWcXmltKwXws7kSwoPqifPjTLv5yYVnc2mxHLM3AZ7f8493H8oLsMEW9WqMOLOvcNc9K0',
          }}
        >
          <div className="hero-overlay" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Mercedes-Benz Digital Live</p>
          <h1>
            The future of excellence is electric, intelligent, and unmistakably Mercedes-Benz.
          </h1>
          <p className="subline">
            Pioneering the electric era with uncompromising luxury and intelligence. Experience the
            new EQS and every masterfully engineered model built for the digital fast lane.
          </p>
          <div className="hero-cta">
            <Link to="/models" className="btn primary">
              Explore models
            </Link>
            <Link to="/test-drive" className="btn secondary">
              Book test drive
            </Link>
          </div>
          <div className="hero-details">
            <span>Live bookable test drive · Dubai</span>
            <span>Feedback score 4.9/5 · Concierge ready</span>
          </div>
        </div>
      </section>

      <section className="member-section">
        <div className="member-section-inner">
          {isAuthenticated ? (
            <>
              <div className="member-heading">
                <p className="eyebrow">Mercedes me Members</p>
                <h2>Unlock concierge-grade experiences</h2>
              </div>
              <div className="member-grid">
                {memberBenefits.map((benefit) => (
                  <article key={benefit.title} className="member-card">
                    <span className="material-symbols-outlined">{benefit.icon}</span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.copy}</p>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="member-cta">
              <p>
                Sign in to reveal live concierge services, member pricing, and premium support tailored for you.
              </p>
              <div className="hero-cta">
                <Link to="/login" className="btn primary">
                  Sign in
                </Link>
                <Link to="/signup" className="btn secondary">
                  Create account
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated Selection</p>
            <h2>Featured Masterpieces</h2>
          </div>
          <div className="carousel-controls">
            <button aria-label="Previous" className="control">
              ←
            </button>
            <button aria-label="Next" className="control">
              →
            </button>
          </div>
        </div>
        <div className="featured-grid">
          {featuredCars.map((car) => (
            <article key={car.id} className="model-card">
              <div className="model-image" style={{ backgroundImage: `url(${car.image})` }}>
                <div className="model-labels">
                  <p>{car.category}</p>
                  <h3>{car.name}</h3>
                </div>
              </div>
              <div className="model-footer">
                <span>{car.price}</span>
                <span className="arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="innovation-section">
        <div className="innovation-heading">
          <p className="eyebrow">Latest Innovations</p>
          <h2>Cutting-edge engineering, sustainable performance.</h2>
        </div>
        <div className="innovation-grid">
          {innovationHighlights.map((item) => (
            <article key={item.title} className="innovation-card">
              <span className="icon material-symbols-outlined">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ai-section">
        <div className="ai-panel">
          <h2>Tailored for you</h2>
          <p>
            Our intelligent concierge analyzes your lifestyle to recommend a Mercedes-Benz model
            matched to your driving habits and aesthetic preferences.
          </p>
          <div className="ai-steps">
            {aiSteps.map((step) => (
              <div key={step} className="ai-step">
                <span>{step}</span>
              </div>
            ))}
          </div>
          <Link to="/models" className="btn primary">Start configuration</Link>
        </div>
        <div className="ai-visual">
          <div className="ai-visual-card">
            <span className="material-symbols-outlined">psychology</span>
            <h4>Analyzing...</h4>
            <p>Synchronizing your preferences with our fleet database.</p>
          </div>
        </div>
      </section>

      <footer className="luxury-footer">
        <div className="footer-grid">
          <div>
            <div className="brand">Mercedes-Benz</div>
            <p>Redefining the standard of luxury and innovation since 1886.</p>
          </div>
          <div>
            <h4>Vehicles</h4>
            <ul>
              <li>Electric</li>
              <li>Sedans</li>
              <li>SUVs</li>
              <li>AMG Performance</li>
            </ul>
          </div>
          <div>
            <h4>Experience</h4>
            <ul>
              <li>Financial services</li>
              <li>Mercedes me</li>
              <li>Sustainability</li>
              <li>Careers</li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <div className="footer-icons">
              <span className="material-symbols-outlined">share</span>
              <span className="material-symbols-outlined">location_on</span>
              <span className="material-symbols-outlined">mail</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-links">
            <span>Privacy Policy</span>
            <span>Legal Notice</span>
            <span>Cookies</span>
            <span>Contact</span>
            <span>Sustainability</span>
          </div>
          <p>© 2024 Mercedes-Benz AG. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
};

export default Landing;
