import { FaLeaf, FaHeart, FaCheckCircle, FaMapMarkerAlt, FaPhone, FaClock, FaParking, FaCreditCard } from 'react-icons/fa';
import { CLINIC_INFO } from '../lib/constants';

export default function About() {
    return (
        <>
            {/* Page Hero */}
            <section className="about-page-hero">
                <div className="container">
                    <h1>About Us</h1>
                    <p>Discover our commitment to natural healing and holistic wellness</p>
                </div>
            </section>

            {/* Doctor Profile */}
            <section className="section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=450&fit=crop"
                                alt="Dr. M. Gomathi BHMS"
                            />
                        </div>
                        <div className="about-content">
                            <h2>Meet <span className="gradient-text">{CLINIC_INFO.doctor}</span></h2>
                            <p>
                                Dr. M. Gomathi is a highly experienced and compassionate homeopathic
                                physician with a BHMS (Bachelor of Homeopathic Medicine and Surgery)
                                degree. With over a decade of dedicated practice, she has helped
                                hundreds of patients overcome chronic health conditions naturally.
                            </p>
                            <p>
                                Known for her patience, thorough consultations, and regular follow-ups
                                on patient progress, Dr. Gomathi takes the time to understand each
                                patient's unique constitution and health history to prescribe the
                                most effective remedies.
                            </p>
                            <div className="about-highlights">
                                <div className="about-highlight">
                                    <div className="about-highlight-icon"><FaCheckCircle /></div>
                                    <div className="about-highlight-text">
                                        <strong>BHMS Qualified</strong> — Bachelor of Homeopathic Medicine and Surgery
                                    </div>
                                </div>
                                <div className="about-highlight">
                                    <div className="about-highlight-icon"><FaCheckCircle /></div>
                                    <div className="about-highlight-text">
                                        <strong>500+ Patients Treated</strong> — across all age groups and conditions
                                    </div>
                                </div>
                                <div className="about-highlight">
                                    <div className="about-highlight-icon"><FaCheckCircle /></div>
                                    <div className="about-highlight-text">
                                        <strong>5.0 Google Rating</strong> — consistently praised by patients
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Homeopathy */}
            <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
                <div className="container">
                    <h2 className="section-title">What is <span className="gradient-text">Homeopathy?</span></h2>
                    <p className="section-subtitle">
                        A gentle yet powerful system of medicine that treats the whole person, not just the disease.
                    </p>
                    <div className="features-grid">
                        {[
                            {
                                icon: <FaLeaf />,
                                title: 'Natural Remedies',
                                desc: 'Homeopathic medicines are prepared from natural sources like plants, minerals, and biological substances. They are diluted to micro-doses that stimulate healing without toxicity.'
                            },
                            {
                                icon: <FaHeart />,
                                title: 'Like Cures Like',
                                desc: 'Based on the principle of "Similia Similibus Curentur" — a substance that causes symptoms in a healthy person can cure similar symptoms in a sick person when given in minute doses.'
                            },
                            {
                                icon: <FaCheckCircle />,
                                title: 'Conditions We Treat',
                                desc: 'Skin diseases (eczema, psoriasis, acne), thyroid disorders, allergies, asthma, hair fall, PCOD, digestive issues, joint pain, anxiety, and pediatric conditions.'
                            },
                        ].map((item, i) => (
                            <div key={i} className="card feature-card">
                                <div className="feature-icon">{item.icon}</div>
                                <h3 className="feature-title">{item.title}</h3>
                                <p className="feature-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Clinic Facilities */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">Our <span className="gradient-text">Clinic</span></h2>
                    <p className="section-subtitle">
                        A comfortable and welcoming environment for your healing journey.
                    </p>
                    <div className="features-grid">
                        {[
                            { icon: <FaMapMarkerAlt />, title: 'Prime Location', desc: CLINIC_INFO.address },
                            { icon: <FaClock />, title: 'Convenient Hours', desc: 'Mon-Sat: 10AM-12:30PM & 5PM-9PM | Sunday: 10AM-7PM' },
                            { icon: <FaPhone />, title: 'Easy Contact', desc: `Call us at ${CLINIC_INFO.phone} or book online` },
                            { icon: <FaParking />, title: 'Free Parking', desc: 'Spacious free parking lot available for all patients' },
                            { icon: <FaCreditCard />, title: 'Digital Payments', desc: 'Google Pay, UPI, and all major digital payment methods accepted' },
                            { icon: <FaHeart />, title: 'Women-Owned', desc: 'A safe, comfortable, and empathetic healthcare environment for all' },
                        ].map((item, i) => (
                            <div key={i} className="card feature-card">
                                <div className="feature-icon">{item.icon}</div>
                                <h3 className="feature-title">{item.title}</h3>
                                <p className="feature-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Google Maps Embed */}
            <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
                <div className="container">
                    <h2 className="section-title">Find <span className="gradient-text">Us</span></h2>
                    <p className="section-subtitle">Visit us at our clinic in Kovilambakkam, Chennai.</p>
                    <div style={{ borderRadius: 'var(--radius-2xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5!2d80.2!3d12.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU1JzQ4LjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Varam Homeopathy Clinic Location"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
