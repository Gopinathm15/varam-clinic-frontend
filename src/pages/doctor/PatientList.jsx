import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaUsers, FaPhone, FaEnvelope } from 'react-icons/fa';
import { format } from 'date-fns';
import { patientsApi } from '../../services/api';

const DEMO_PATIENTS = [
    { id: '1', full_name: 'Anitha Felicia', email: 'anitha@gmail.com', mobile: '9876543210', created_at: '2025-01-10', visit_count: 5 },
    { id: '2', full_name: 'Rajkumar Varadharajan', email: 'rajkumar@gmail.com', mobile: '9876543211', created_at: '2025-02-15', visit_count: 3 },
    { id: '3', full_name: 'Selvalakshmi S.', email: 'selva@gmail.com', mobile: '9876543212', created_at: '2024-11-20', visit_count: 8 },
    { id: '4', full_name: 'Sharma Sathish', email: 'sharma@gmail.com', mobile: '9876543213', created_at: '2024-12-05', visit_count: 4 },
    { id: '5', full_name: 'Viswanathan Dharmarajan', email: 'viswa@gmail.com', mobile: '9876543214', created_at: '2025-01-28', visit_count: 6 },
    { id: '6', full_name: 'Ayesha Suhaina', email: 'ayesha@gmail.com', mobile: '9876543215', created_at: '2025-03-01', visit_count: 2 },
];

export default function PatientList() {
    const [patients, setPatients] = useState(DEMO_PATIENTS);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadPatients();
    }, []);

    async function loadPatients() {
        try {
            const data = await patientsApi.getAll();
            setPatients(data);
        } catch {
            // Use demo data
        }
    }

    async function handleSearch(query) {
        setSearchQuery(query);
        if (!query.trim()) {
            loadPatients();
            return;
        }
        setLoading(true);
        try {
            const data = await patientsApi.search(query);
            setPatients(data);
        } catch {
            // Filter demo data locally
            const q = query.toLowerCase();
            setPatients(DEMO_PATIENTS.filter(p =>
                p.full_name.toLowerCase().includes(q) || p.mobile.includes(q)
            ));
        } finally {
            setLoading(false);
        }
    }

    function getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }

    return (
        <div>
            <div className="dashboard-header">
                <div className="dashboard-title">
                    <FaUsers style={{ marginRight: '0.5rem' }} /> Patients
                </div>
                <span className="badge badge-primary">{patients.length} patients</span>
            </div>

            {/* Search */}
            <div className="filters-bar">
                <div className="search-input-wrapper" style={{ maxWidth: '400px' }}>
                    <FaSearch className="search-icon" />
                    <input
                        className="input"
                        placeholder="Search by name or mobile number..."
                        value={searchQuery}
                        onChange={e => handleSearch(e.target.value)}
                        style={{ paddingLeft: '2.75rem' }}
                    />
                </div>
            </div>

            {/* Patients Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-lg)' }}>
                {patients.map(patient => (
                    <Link key={patient.id} to={`/doctor/patients/${patient.id}`} style={{ textDecoration: 'none' }}>
                        <div className="card" style={{ padding: 'var(--space-xl)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                                <div className="table-avatar" style={{ width: '48px', height: '48px', fontSize: '1rem' }}>
                                    {getInitials(patient.full_name)}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>{patient.full_name}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                        Registered: {format(new Date(patient.created_at), 'dd MMM yyyy')}
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                    <FaPhone style={{ color: 'var(--color-primary)', fontSize: '0.8rem' }} />
                                    {patient.mobile}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                    <FaEnvelope style={{ color: 'var(--color-primary)', fontSize: '0.8rem' }} />
                                    {patient.email}
                                </div>
                            </div>
                            <div style={{ marginTop: 'var(--space-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span className="badge badge-primary">{patient.visit_count || 0} visits</span>
                                <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 600 }}>View Details →</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {patients.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon"><FaUsers /></div>
                    <div className="empty-state-text">No patients found</div>
                    <p style={{ color: 'var(--color-text-muted)' }}>Try a different search term</p>
                </div>
            )}
        </div>
    );
}
