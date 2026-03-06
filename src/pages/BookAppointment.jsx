import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaHospital, FaUser, FaPhone, FaEnvelope, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { format, addDays, startOfDay, getDay } from 'date-fns';
import { supabase } from '../lib/supabase';
import { generateTimeSlots, DAY_NAMES, CONSULTATION_TYPES } from '../lib/constants';

export default function BookAppointment() {
    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [consultationType, setConsultationType] = useState(null);
    const [formData, setFormData] = useState({ name: '', mobile: '', email: '', notes: '' });
    const [submitting, setSubmitting] = useState(false);
    const [booked, setBooked] = useState(false);
    const [bookingError, setBookingError] = useState(null);

    // Booked slots for the selected date fetched from Supabase
    const [bookedSlots, setBookedSlots] = useState([]);
    const [loadingSlots, setLoadingSlots] = useState(false);

    // Generate next 14 days
    const dates = useMemo(() => {
        const today = startOfDay(new Date());
        return Array.from({ length: 14 }, (_, i) => {
            const date = addDays(today, i);
            return {
                date,
                dayName: DAY_NAMES[getDay(date)],
                formatted: format(date, 'yyyy-MM-dd'),
                display: format(date, 'dd'),
                month: format(date, 'MMM'),
                dayShort: format(date, 'EEE'),
                isToday: i === 0,
            };
        });
    }, []);

    // Generate slots for selected date
    const slots = useMemo(() => {
        if (!selectedDate) return [];
        return generateTimeSlots(selectedDate.dayName);
    }, [selectedDate]);

    const morningSlots = slots.filter(s => s.session === 'Morning' || s.session === 'All Day');
    const eveningSlots = slots.filter(s => s.session === 'Evening');

    // Fetch already-booked slots from Supabase when date changes
    useEffect(() => {
        if (!selectedDate) return;
        async function fetchBookedSlots() {
            setLoadingSlots(true);
            setBookedSlots([]);
            const { data, error } = await supabase
                .from('appointments')
                .select('slot_start')
                .eq('appointment_date', selectedDate.formatted)
                .in('status', ['booked', 'confirmed']);
            if (!error && data) {
                setBookedSlots(data.map(r => r.slot_start));
            }
            setLoadingSlots(false);
        }
        fetchBookedSlots();
    }, [selectedDate]);

    function handleDateSelect(dateObj) {
        setSelectedDate(dateObj);
        setSelectedSlot(null);
    }

    function handleSlotSelect(slot) {
        if (bookedSlots.includes(slot.start)) return; // Blocked
        setSelectedSlot(slot);
    }

    function nextStep() { setStep(s => s + 1); }
    function prevStep() { setStep(s => s - 1); }

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitting(true);
        setBookingError(null);
        try {
            const { error } = await supabase
                .from('appointments')
                .insert({
                    appointment_date: selectedDate.formatted,
                    slot_start: selectedSlot.start,
                    slot_end: selectedSlot.end,
                    consultation_type: consultationType,
                    patient_name: formData.name,
                    patient_mobile: formData.mobile,
                    patient_email: formData.email,
                    notes: formData.notes || null,
                    status: 'booked',
                });

            if (error) throw new Error(error.message || 'Failed to book appointment');
            setBooked(true);
        } catch (err) {
            console.error('Booking error:', err);
            setBookingError(err.message || 'Unable to book appointment right now. Please try again later.');
        } finally {
            setSubmitting(false);
        }
    }

    const canGoStep2 = !!selectedDate;
    const canGoStep3 = !!selectedSlot && !!consultationType;

    const steps = [
        { num: 1, label: 'Select Date' },
        { num: 2, label: 'Choose Slot' },
        { num: 3, label: 'Details & Confirm' },
    ];

    // ─── SUCCESS SCREEN ───────────────────────────────────────────────────────
    if (booked) {
        return (
            <div className="booking-page">
                <div className="container">
                    <div className="card confirmation-card animate-in">
                        <div className="confirmation-icon"><FaCheckCircle /></div>
                        <h2 style={{ marginBottom: 'var(--space-md)' }}>Appointment Booked!</h2>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-xl)', lineHeight: 1.7 }}>
                            Your {consultationType === 'video' ? 'video consultation' : 'in-clinic visit'} has been booked for
                            <strong> {selectedDate && format(selectedDate.date, 'EEEE, dd MMMM yyyy')}</strong> at
                            <strong> {selectedSlot?.label}</strong>.
                        </p>
                        <div style={{ background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)', textAlign: 'left' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', fontSize: '0.9rem' }}>
                                <div><strong>Patient:</strong> {formData.name}</div>
                                <div><strong>Type:</strong> {consultationType === 'video' ? 'Video Call' : 'In-Clinic'}</div>
                                <div><strong>Date:</strong> {selectedDate && format(selectedDate.date, 'dd MMM yyyy')}</div>
                                <div><strong>Time:</strong> {selectedSlot?.label}</div>
                            </div>
                        </div>
                        {consultationType === 'video' && (
                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-lg)' }}>
                                📹 A video call link will be shared with you before the appointment via WhatsApp/Email.
                            </p>
                        )}
                        <Link to="/" className="btn btn-primary">Back to Home</Link>
                    </div>
                </div>
            </div>
        );
    }

    // ─── SLOT RENDERER ────────────────────────────────────────────────────────
    function SlotButton({ slot }) {
        const isBooked = bookedSlots.includes(slot.start);
        const isSelected = selectedSlot?.start === slot.start;
        return (
            <button
                key={slot.start}
                className={`slot-btn ${isSelected ? 'selected' : ''} ${isBooked ? 'booked' : ''}`}
                onClick={() => handleSlotSelect(slot)}
                disabled={isBooked}
                title={isBooked ? 'Already booked' : slot.label}
            >
                {slot.label}
                {isBooked && <span className="slot-booked-badge">Booked</span>}
            </button>
        );
    }

    // ─── BOOKING WIZARD ───────────────────────────────────────────────────────
    return (
        <>
            <section className="about-page-hero">
                <div className="container">
                    <h1>Book Appointment</h1>
                    <p>Choose your preferred date, time, and consultation type</p>
                </div>
            </section>

            <div className="booking-page">
                <div className="container">
                    <div className="booking-container">
                        {/* Progress Steps */}
                        <div className="booking-steps">
                            {steps.map((s, i) => (
                                <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                    <div className={`booking-step ${step === s.num ? 'active' : ''} ${step > s.num ? 'completed' : ''}`}>
                                        <div className="booking-step-number">
                                            {step > s.num ? '✓' : s.num}
                                        </div>
                                        <span className="booking-step-label">{s.label}</span>
                                    </div>
                                    {i < steps.length - 1 && <div className="booking-step-divider" />}
                                </div>
                            ))}
                        </div>

                        {/* Step 1: Select Date */}
                        {step === 1 && (
                            <div className="card booking-card animate-in">
                                <h3><FaCalendarAlt style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }} /> Select Date</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 'var(--space-sm)' }}>
                                    {dates.map(d => (
                                        <button
                                            key={d.formatted}
                                            className={`date-cell ${selectedDate?.formatted === d.formatted ? 'selected' : ''} ${d.isToday ? 'today' : ''}`}
                                            onClick={() => handleDateSelect(d)}
                                        >
                                            <div className="date-weekday">{d.dayShort}</div>
                                            <div style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.25rem 0' }}>{d.display}</div>
                                            <div style={{ fontSize: '0.7rem', color: 'inherit', opacity: 0.7 }}>{d.month}</div>
                                        </button>
                                    ))}
                                </div>
                                <div className="booking-actions">
                                    <div />
                                    <button className="btn btn-primary" disabled={!canGoStep2} onClick={nextStep}>
                                        Continue <HiArrowRight />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Choose Slot & Type */}
                        {step === 2 && (
                            <div className="card booking-card animate-in">
                                <h3><FaClock style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }} /> Choose Time Slot</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-lg)' }}>
                                    {selectedDate && format(selectedDate.date, 'EEEE, dd MMMM yyyy')}
                                </p>

                                {/* Legend */}
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: 'var(--space-lg)', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <span style={{ width: 12, height: 12, borderRadius: 4, background: 'var(--color-primary)', display: 'inline-block' }} /> Available
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <span style={{ width: 12, height: 12, borderRadius: 4, background: '#dc3545', display: 'inline-block' }} /> Booked
                                    </span>
                                </div>

                                {loadingSlots ? (
                                    <div style={{ textAlign: 'center', padding: 'var(--space-xl)', color: 'var(--color-text-muted)' }}>
                                        <div className="spinner" style={{ margin: '0 auto var(--space-md)' }} />
                                        Loading available slots…
                                    </div>
                                ) : (
                                    <>
                                        {morningSlots.length > 0 && (
                                            <>
                                                <div className="slot-session-title">☀️ Morning Session</div>
                                                <div className="slot-grid">
                                                    {morningSlots.map(slot => <SlotButton key={slot.start} slot={slot} />)}
                                                </div>
                                            </>
                                        )}
                                        {eveningSlots.length > 0 && (
                                            <>
                                                <div className="slot-session-title">🌙 Evening Session</div>
                                                <div className="slot-grid">
                                                    {eveningSlots.map(slot => <SlotButton key={slot.start} slot={slot} />)}
                                                </div>
                                            </>
                                        )}
                                    </>
                                )}

                                <h3 style={{ marginTop: 'var(--space-2xl)' }}>
                                    <FaHospital style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }} /> Consultation Type
                                </h3>
                                <div className="consultation-type-grid" style={{ marginTop: 'var(--space-md)' }}>
                                    <button
                                        className={`type-card ${consultationType === 'clinic' ? 'selected' : ''}`}
                                        onClick={() => setConsultationType('clinic')}
                                    >
                                        <div className="type-card-icon">🏥</div>
                                        <div className="type-card-title">In-Clinic Visit</div>
                                        <div className="type-card-desc">Visit the clinic for face-to-face consultation</div>
                                    </button>
                                    <button
                                        className={`type-card ${consultationType === 'video' ? 'selected' : ''}`}
                                        onClick={() => setConsultationType('video')}
                                    >
                                        <div className="type-card-icon">📹</div>
                                        <div className="type-card-title">Video Consultation</div>
                                        <div className="type-card-desc">Connect via video call from home</div>
                                    </button>
                                </div>

                                <div className="booking-actions">
                                    <button className="btn btn-secondary" onClick={prevStep}>
                                        <HiArrowLeft /> Back
                                    </button>
                                    <button className="btn btn-primary" disabled={!canGoStep3} onClick={nextStep}>
                                        Continue <HiArrowRight />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Details & Confirm */}
                        {step === 3 && (
                            <div className="card booking-card animate-in">
                                <h3>
                                    <FaCheckCircle style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }} /> Confirm Details
                                </h3>

                                {/* Summary */}
                                <div style={{ background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', fontSize: '0.9rem' }}>
                                        <div><strong>📅 Date:</strong> {selectedDate && format(selectedDate.date, 'EEE, dd MMM yyyy')}</div>
                                        <div><strong>⏰ Time:</strong> {selectedSlot?.label}</div>
                                        <div><strong>{consultationType === 'video' ? '📹' : '🏥'} Type:</strong> {consultationType === 'video' ? 'Video Call' : 'In-Clinic'}</div>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="booking-form-grid">
                                        <div className="input-group">
                                            <label className="input-label"><FaUser style={{ marginRight: '0.25rem' }} /> Full Name</label>
                                            <input
                                                className="input"
                                                type="text"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                required
                                                placeholder="Enter your full name"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="input-label"><FaPhone style={{ marginRight: '0.25rem' }} /> Mobile Number</label>
                                            <input
                                                className="input"
                                                type="tel"
                                                value={formData.mobile}
                                                onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                                                required
                                                placeholder="Enter 10-digit mobile number"
                                                pattern="[0-9]{10}"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="input-label"><FaEnvelope style={{ marginRight: '0.25rem' }} /> Email</label>
                                            <input
                                                className="input"
                                                type="email"
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                required
                                                placeholder="Enter email address"
                                            />
                                        </div>
                                        <div className="input-group full-width">
                                            <label className="input-label">Complete Description / Notes (Optional)</label>
                                            <textarea
                                                className="input textarea"
                                                value={formData.notes}
                                                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                                placeholder="Describe your symptoms, concerns, or any specific requests..."
                                                rows={3}
                                            />
                                        </div>
                                    </div>

                                    {bookingError && (
                                        <div style={{
                                            background: 'rgba(220, 53, 69, 0.1)',
                                            border: '1px solid rgba(220, 53, 69, 0.3)',
                                            borderRadius: 'var(--radius-lg)',
                                            padding: 'var(--space-md) var(--space-lg)',
                                            marginBottom: 'var(--space-lg)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-sm)',
                                            color: '#dc3545',
                                            fontSize: '0.9rem',
                                        }}>
                                            <FaExclamationTriangle style={{ flexShrink: 0 }} />
                                            <span>{bookingError}</span>
                                        </div>
                                    )}

                                    <div className="booking-actions">
                                        <button type="button" className="btn btn-secondary" onClick={prevStep}>
                                            <HiArrowLeft /> Back
                                        </button>
                                        <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                                            {submitting ? 'Booking...' : '✓ Confirm Booking'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
