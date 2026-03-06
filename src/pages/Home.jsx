import { Link } from 'react-router-dom';
import { FaLeaf, FaCalendarCheck, FaUserMd, FaStar, FaHeart, FaShieldAlt, FaCheckCircle, FaPhone } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { CLINIC_INFO } from '../lib/constants';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text">
                            <div className="hero-badge">
                                <FaLeaf /> Trusted Homeopathy Care
                            </div>
                            <h1 className="hero-title">
                                Healing <span className="gradient-text">Naturally</span>,<br />
                                Living Fully
                            </h1>
                            <p className="hero-description">
                                Welcome to {CLINIC_INFO.name}. Experience personalized homeopathic
                                treatments by {CLINIC_INFO.doctor} — gentle, effective, and
                                tailored to your unique health needs.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/book" className="btn btn-primary btn-lg">
                                    <FaCalendarCheck /> Book Appointment
                                </Link>
                                <Link to="/about" className="btn btn-secondary btn-lg">
                                    Learn More <HiArrowRight />
                                </Link>
                            </div>
                            <div className="hero-stats">
                                <div className="hero-stat">
                                    <div className="hero-stat-value">5.0</div>
                                    <div className="hero-stat-label">Google Rating</div>
                                </div>
                                <div className="hero-stat">
                                    <div className="hero-stat-value">500+</div>
                                    <div className="hero-stat-label">Happy Patients</div>
                                </div>
                                <div className="hero-stat">
                                    <div className="hero-stat-value">10+</div>
                                    <div className="hero-stat-label">Years Experience</div>
                                </div>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="hero-image-wrapper">
                                <img
                                    src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=500&fit=crop"
                                    alt="Homeopathy medicines and natural healing"
                                />
                            </div>
                            <div className="hero-floating-card top-right">
                                <div className="hero-floating-icon green">
                                    <FaShieldAlt />
                                </div>
                                <div className="hero-floating-text">
                                    <strong>100% Natural</strong>
                                    <span>No side effects</span>
                                </div>
                            </div>
                            <div className="hero-floating-card bottom-left">
                                <div className="hero-floating-icon gold">
                                    <FaStar />
                                </div>
                                <div className="hero-floating-text">
                                    <strong>5.0 ★ Rating</strong>
                                    <span>{CLINIC_INFO.reviewCount} reviews</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
                <div className="container">
                    <h2 className="section-title">Why Choose <span className="gradient-text">Homeopathy?</span></h2>
                    <p className="section-subtitle">
                        Homeopathy treats the root cause, not just the symptoms, offering a holistic path to lasting health.
                    </p>
                    <div className="features-grid">
                        {[
                            { icon: <FaLeaf />, title: 'Natural & Safe', desc: 'Homeopathic remedies are derived from natural substances, making them gentle and free from harmful side effects.' },
                            { icon: <FaHeart />, title: 'Holistic Healing', desc: 'We treat the whole person — mind, body, and spirit — addressing the root cause of your health concerns.' },
                            { icon: <FaUserMd />, title: 'Personalized Care', desc: 'Every treatment plan is uniquely tailored to your individual symptoms, constitution, and health history.' },
                            { icon: <FaShieldAlt />, title: 'Immunity Boost', desc: 'Homeopathy enhances your body\'s natural immune response, building long-term resistance to illness.' },
                            { icon: <FaCheckCircle />, title: 'Chronic Disease Care', desc: 'Effective treatment for chronic conditions like skin diseases, thyroid, allergies, and respiratory issues.' },
                            { icon: <FaStar />, title: 'All Age Groups', desc: 'Safe for everyone — from infants to elderly. Gentle medicines suitable for pregnant women and children.' },
                        ].map((feature, i) => (
                            <div key={i} className={`card feature-card animate-in animate-in-delay-${i % 4}`}>
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-desc">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Clinic Section */}
            <section className="section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=450&fit=crop"
                                alt="Doctor consulting patient"
                            />
                        </div>
                        <div className="about-content">
                            <h2>About Our <span className="gradient-text">Clinic</span></h2>
                            <p>
                                {CLINIC_INFO.name} is led by {CLINIC_INFO.doctor}, a dedicated
                                homeopathic practitioner committed to providing compassionate, evidence-based
                                homeopathic care in Chennai.
                            </p>
                            <p>
                                Our clinic specializes in treating chronic diseases, skin conditions,
                                thyroid disorders, hormonal imbalances, allergies, and pediatric care
                                using safe, natural homeopathic remedies.
                            </p>
                            <div className="about-highlights">
                                <div className="about-highlight">
                                    <div className="about-highlight-icon"><FaCheckCircle /></div>
                                    <div className="about-highlight-text">
                                        <strong>Women-Owned Clinic</strong> — personalized care in a comfortable environment
                                    </div>
                                </div>
                                <div className="about-highlight">
                                    <div className="about-highlight-icon"><FaCheckCircle /></div>
                                    <div className="about-highlight-text">
                                        <strong>Digital Payments</strong> — Google Pay and other digital payments accepted
                                    </div>
                                </div>
                                <div className="about-highlight">
                                    <div className="about-highlight-icon"><FaCheckCircle /></div>
                                    <div className="about-highlight-text">
                                        <strong>Free Parking</strong> — convenient free parking lot available
                                    </div>
                                </div>
                            </div>
                            <Link to="/about" className="btn btn-primary" style={{ marginTop: '2rem' }}>
                                Learn More About Us <HiArrowRight />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section">
                <div className="container">
                    <div className="cta-section">
                        <h2 className="cta-title">Ready to Start Your Healing Journey?</h2>
                        <p className="cta-description">
                            Book your consultation today and experience the transformative power of homeopathy.
                        </p>
                        <div className="cta-buttons">
                            <Link to="/book" className="btn btn-accent btn-lg">
                                <FaCalendarCheck /> Book Now
                            </Link>
                            <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="btn btn-secondary btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}>
                                <FaPhone /> Call Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
