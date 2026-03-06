import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaCalendarAlt, FaPlus, FaEdit, FaArrowLeft, FaPills, FaStethoscope, FaNotesMedical, FaClock } from 'react-icons/fa';
import { format } from 'date-fns';
import { patientsApi, consultationsApi } from '../../services/api';

const DEMO_PATIENT = {
    id: '1',
    full_name: 'Selvalakshmi Sivamanikandan',
    email: 'selva@gmail.com',
    mobile: '9876543212',
    created_at: '2024-11-20',
    visit_count: 4,
};

const DEMO_CONSULTATIONS = [
    { id: '1', created_at: '2026-03-01', symptoms: 'Hair fall, weight gain, irregular cycles', diagnosis: 'Hypothyroidism', medicines_prescribed: 'Thyroidinum 30C - twice daily\nCalc Carb 200 - weekly once', notes: 'Patient showing improvement. Continue current medicines.', follow_up_date: '2026-03-15' },
    { id: '2', created_at: '2026-02-01', symptoms: 'Fatigue, hair fall, weight gain', diagnosis: 'Hypothyroidism - followup', medicines_prescribed: 'Thyroidinum 30C - twice daily\nNatrum Mur 200 - weekly once', notes: 'Thyroid levels improving. Hair fall reduced by 40%.', follow_up_date: '2026-03-01' },
    { id: '3', created_at: '2025-12-15', symptoms: 'Extreme fatigue, hair fall increasing, weight gain of 5kg in 2 months, irregular menstrual cycles', diagnosis: 'Hypothyroidism (TSH: 8.5)', medicines_prescribed: 'Thyroidinum 30C - twice daily\nCalc Carb 200 - weekly once\nLycopodium 30C - for digestion', notes: 'New patient. Started on constitutional treatment. Advised thyroid panel after 2 months.', follow_up_date: '2026-02-01' },
];

export default function PatientDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(DEMO_PATIENT);
    const [consultations, setConsultations] = useState(DEMO_CONSULTATIONS);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ symptoms: '', diagnosis: '', medicines_prescribed: '', notes: '', follow_up_date: '' });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadPatient();
    }, [id]);

    async function loadPatient() {
        try {
            const data = await patientsApi.getById(id);
            setPatient(data.patient || data);
            if (data.consultations) setConsultations(data.consultations);
            else {
                const consData = await consultationsApi.getByPatient(id);
                setConsultations(consData);
            }
        } catch {
            // Use demo data
        }
    }

    function startEdit(consultation) {
        setEditingId(consultation.id);
        setFormData({
            symptoms: consultation.symptoms,
            diagnosis: consultation.diagnosis,
            medicines_prescribed: consultation.medicines_prescribed,
            notes: consultation.notes,
            follow_up_date: consultation.follow_up_date || '',
        });
        setShowForm(true);
    }

    function startNew() {
        setEditingId(null);
        setFormData({ symptoms: '', diagnosis: '', medicines_prescribed: '', notes: '', follow_up_date: '' });
        setShowForm(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        try {
            if (editingId) {
                await consultationsApi.update(editingId, formData);
                setConsultations(prev => prev.map(c => c.id === editingId ? { ...c, ...formData } : c));
            } else {
                const data = await consultationsApi.create({ ...formData, patient_id: id });
                setConsultations(prev => [{ ...formData, id: data?.id || Date.now().toString(), created_at: new Date().toISOString() }, ...prev]);
            }
        } catch {
            // Update locally
            if (editingId) {
                setConsultations(prev => prev.map(c => c.id === editingId ? { ...c, ...formData } : c));
            } else {
                setConsultations(prev => [{ ...formData, id: Date.now().toString(), created_at: new Date().toISOString() }, ...prev]);
            }
        } finally {
            setSaving(false);
            setShowForm(false);
            setEditingId(null);
        }
    }

    function getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    return (
        <div>
            <button onClick={() => navigate('/doctor/patients')} className="btn btn-secondary btn-sm" style={{ marginBottom: 'var(--space-xl)' }}>
                <FaArrowLeft /> Back to Patients
            </button>

            {/* Patient Header */}
            <div className="card" style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
                <div className="patient-header">
                    <div className="patient-avatar-lg">{getInitials(patient.full_name)}</div>
                    <div className="patient-info">
                        <h2>{patient.full_name}</h2>
                        <div className="patient-meta">
                            <span className="patient-meta-item"><FaPhone /> {patient.mobile}</span>
                            <span className="patient-meta-item"><FaEnvelope /> {patient.email}</span>
                            <span className="patient-meta-item"><FaCalendarAlt /> Registered: {format(new Date(patient.created_at), 'dd MMM yyyy')}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Consultation Button */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700 }}>
                    <FaNotesMedical style={{ marginRight: '0.5rem', color: 'var(--color-primary)' }} />
                    Consultation History
                </h3>
                <button onClick={startNew} className="btn btn-primary btn-sm">
                    <FaPlus /> Add Consultation
                </button>
            </div>

            {/* Consultation Form */}
            {showForm && (
                <div className="card animate-in" style={{ padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
                    <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, marginBottom: 'var(--space-xl)' }}>
                        {editingId ? '✏️ Edit Consultation' : '➕ New Consultation'}
                    </h3>
                    <form onSubmit={handleSubmit} className="consultation-form">
                        <div className="form-grid">
                            <div className="input-group full-width">
                                <label className="input-label"><FaStethoscope style={{ marginRight: '0.25rem' }} /> Symptoms</label>
                                <textarea className="input textarea" value={formData.symptoms} onChange={e => setFormData({ ...formData, symptoms: e.target.value })} required placeholder="Patient's symptoms..." rows={3} />
                            </div>
                            <div className="input-group full-width">
                                <label className="input-label">Diagnosis</label>
                                <input className="input" value={formData.diagnosis} onChange={e => setFormData({ ...formData, diagnosis: e.target.value })} required placeholder="Diagnosis..." />
                            </div>
                            <div className="input-group full-width">
                                <label className="input-label"><FaPills style={{ marginRight: '0.25rem' }} /> Medicines Prescribed</label>
                                <textarea className="input textarea" value={formData.medicines_prescribed} onChange={e => setFormData({ ...formData, medicines_prescribed: e.target.value })} required placeholder="Medicine name - dosage (one per line)" rows={4} />
                            </div>
                            <div className="input-group full-width">
                                <label className="input-label">Notes</label>
                                <textarea className="input textarea" value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} placeholder="Additional notes..." rows={3} />
                            </div>
                            <div className="input-group">
                                <label className="input-label"><FaClock style={{ marginRight: '0.25rem' }} /> Follow-up Date</label>
                                <input className="input" type="date" value={formData.follow_up_date} onChange={e => setFormData({ ...formData, follow_up_date: e.target.value })} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-xl)' }}>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Saving...' : editingId ? 'Update Consultation' : 'Save Consultation'}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={() => { setShowForm(false); setEditingId(null); }}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Timeline */}
            <div className="timeline">
                {consultations.map(consultation => (
                    <div key={consultation.id} className="timeline-item">
                        <div className="timeline-dot" />
                        <div className="card timeline-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div className="timeline-date">
                                    {format(new Date(consultation.created_at), 'dd MMMM yyyy')}
                                </div>
                                <button onClick={() => startEdit(consultation)} className="btn btn-secondary btn-sm">
                                    <FaEdit /> Edit
                                </button>
                            </div>
                            <div className="timeline-detail">
                                <div className="timeline-detail-label">Symptoms</div>
                                <div className="timeline-detail-text">{consultation.symptoms}</div>
                            </div>
                            <div className="timeline-detail">
                                <div className="timeline-detail-label">Diagnosis</div>
                                <div className="timeline-detail-text">{consultation.diagnosis}</div>
                            </div>
                            <div className="timeline-detail">
                                <div className="timeline-detail-label">Medicines Prescribed</div>
                                <div className="timeline-detail-text" style={{ whiteSpace: 'pre-line' }}>{consultation.medicines_prescribed}</div>
                            </div>
                            {consultation.notes && (
                                <div className="timeline-detail">
                                    <div className="timeline-detail-label">Notes</div>
                                    <div className="timeline-detail-text">{consultation.notes}</div>
                                </div>
                            )}
                            {consultation.follow_up_date && (
                                <div style={{ marginTop: 'var(--space-md)' }}>
                                    <span className="badge badge-warning">
                                        <FaClock /> Follow-up: {format(new Date(consultation.follow_up_date), 'dd MMM yyyy')}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {consultations.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon"><FaNotesMedical /></div>
                    <div className="empty-state-text">No consultations yet</div>
                    <button onClick={startNew} className="btn btn-primary" style={{ marginTop: 'var(--space-md)' }}>
                        <FaPlus /> Add First Consultation
                    </button>
                </div>
            )}
        </div>
    );
}
