import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { CLINIC_INFO } from '../../lib/constants';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="footer-brand-name" style={{ display: 'flex', alignItems: 'center' }}>
                            <img src="/logo.png" alt="Clinic Logo" style={{ width: '1.5rem', height: '1.5rem', marginRight: '0.5rem', objectFit: 'contain' }} />
                            {CLINIC_INFO.name}
                        </div>
                        <p className="footer-brand-desc">
                            Experience the gentle power of homeopathy with personalized treatments
                            by {CLINIC_INFO.doctor}. Natural healing for lasting wellness.
                        </p>
                    </div>

                    <div>
                        <h4 className="footer-title">Quick Links</h4>
                        <div className="footer-links">
                            <Link to="/" className="footer-link">Home</Link>
                            <Link to="/about" className="footer-link">About Us</Link>
                            <Link to="/feedback" className="footer-link">Patient Feedback</Link>
                            <Link to="/book" className="footer-link">Book Appointment</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="footer-title">Clinic Hours</h4>
                        <div className="footer-links">
                            <span className="footer-link">Mon - Sat</span>
                            <span className="footer-link" style={{ paddingLeft: '0.5rem', fontSize: '0.85rem' }}>
                                10:00 AM – 12:30 PM
                            </span>
                            <span className="footer-link" style={{ paddingLeft: '0.5rem', fontSize: '0.85rem' }}>
                                5:00 PM – 9:00 PM
                            </span>
                            <span className="footer-link" style={{ marginTop: '0.5rem' }}>Sunday</span>
                            <span className="footer-link" style={{ paddingLeft: '0.5rem', fontSize: '0.85rem' }}>
                                10:00 AM – 7:00 PM
                            </span>
                        </div>
                    </div>

                    <div>
                        <h4 className="footer-title">Contact Us</h4>
                        <div className="footer-contact-item">
                            <FaPhone className="footer-contact-icon" />
                            <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}>{CLINIC_INFO.phone}</a>
                        </div>
                        <div className="footer-contact-item">
                            <FaEnvelope className="footer-contact-icon" />
                            <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                        </div>
                        <div className="footer-contact-item">
                            <FaMapMarkerAlt className="footer-contact-icon" />
                            <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                                {CLINIC_INFO.address}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
                    <div className="footer-social">
                        <a href="#" className="footer-social-link" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="https://instagram.com/dr.mgomathi@gmail.com" className="footer-social-link" aria-label="Instagram"><FaInstagram /></a>
                        <a href={`https://wa.me/91${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="footer-social-link" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
