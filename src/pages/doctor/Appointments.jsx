import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaCalendarAlt } from 'react-icons/fa';
import { format } from 'date-fns';
import { appointmentsApi } from '../../services/api';
import { APPOINTMENT_STATUSES } from '../../lib/constants';

const DEMO_APPOINTMENTS = [
    { id: '1', patient_name: 'Anitha Felicia', patient_mobile: '9876543210', appointment_date: '2026-03-05', slot_start: '10:00', slot_end: '10:30', consultation_type: 'clinic', status: 'confirmed' },
    { id: '2', patient_name: 'Rajkumar V.', patient_mobile: '9876543211', appointment_date: '2026-03-05', slot_start: '10:30', slot_end: '11:00', consultation_type: 'video', status: 'booked' },
    { id: '3', patient_name: 'Selvalakshmi S.', patient_mobile: '9876543212', appointment_date: '2026-03-05', slot_start: '11:00', slot_end: '11:30', consultation_type: 'clinic', status: 'completed' },
    { id: '4', patient_name: 'Sharma Sathish', patient_mobile: '9876543213', appointment_date: '2026-03-04', slot_start: '17:00', slot_end: '17:30', consultation_type: 'clinic', status: 'completed' },
    { id: '5', patient_name: 'Viswanathan D.', patient_mobile: '9876543214', appointment_date: '2026-03-04', slot_start: '17:30', slot_end: '18:00', consultation_type: 'video', status: 'cancelled' },
    { id: '6', patient_name: 'Ayesha Suhaina', patient_mobile: '9876543215', appointment_date: '2026-03-06', slot_start: '10:00', slot_end: '10:30', consultation_type: 'clinic', status: 'booked' },
];

export default function Appointments() {
    const [appointments, setAppointments] = useState(DEMO_APPOINTMENTS);
    const [filterDate, setFilterDate] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadAppointments();
    }, [filterDate, filterStatus]);

    async function loadAppointments() {
        try {
            const params = new URLSearchParams();
            if (filterDate) params.set('date', filterDate);
            if (filterStatus) params.set('status', filterStatus);
            const data = await appointmentsApi.getAll(params.toString());
            setAppointments(data);
        } catch {
            // Use demo data
        }
    }

    async function handleStatusChange(id, newStatus) {
        try {
            await appointmentsApi.updateStatus(id, newStatus);
            setAppointments(prev =>
                prev.map(a => a.id === id ? { ...a, status: newStatus } : a)
            );
        } catch {
            setAppointments(prev =>
                prev.map(a => a.id === id ? { ...a, status: newStatus } : a)
            );
        }
    }

    function formatTime(time) {
        const [h, m] = time.split(':').map(Number);
        const period = h >= 12 ? 'PM' : 'AM';
        const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
        return `${hour}:${String(m).padStart(2, '0')} ${period}`;
    }

    const filtered = appointments.filter(a => {
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            if (!a.patient_name.toLowerCase().includes(q) && !a.patient_mobile.includes(q)) return false;
        }
        return true;
    });

    return (
        <div>
            <div className="dashboard-header">
                <div className="dashboard-title">Appointments</div>
            </div>

            {/* Filters */}
            <div className="filters-bar">
                <div className="search-input-wrapper">
                    <FaSearch className="search-icon" />
                    <input
                        className="input"
                        placeholder="Search by patient name or mobile..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{ paddingLeft: '2.75rem' }}
                    />
                </div>
                <div className="input-group" style={{ minWidth: '160px' }}>
                    <input
                        className="input"
                        type="date"
                        value={filterDate}
                        onChange={e => setFilterDate(e.target.value)}
                    />
                </div>
                <select
                    className="input select"
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    style={{ minWidth: '140px' }}
                >
                    <option value="">All Statuses</option>
                    {Object.entries(APPOINTMENT_STATUSES).map(([key, val]) => (
                        <option key={key} value={key}>{val.label}</option>
                    ))}
                </select>
            </div>

            {/* Table */}
            <div className="card" style={{ padding: 'var(--space-xl)' }}>
                <div className="data-table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="empty-state">
                                            <div className="empty-state-icon"><FaCalendarAlt /></div>
                                            <div className="empty-state-text">No appointments found</div>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map(appt => (
                                    <tr key={appt.id}>
                                        <td>
                                            <div className="name-cell">
                                                <div className="table-avatar">{appt.patient_name[0]}</div>
                                                <div>
                                                    <div style={{ fontWeight: 600, color: 'var(--color-text)' }}>{appt.patient_name}</div>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{appt.patient_mobile}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{format(new Date(appt.appointment_date), 'dd MMM yyyy')}</td>
                                        <td>{formatTime(appt.slot_start)} - {formatTime(appt.slot_end)}</td>
                                        <td>
                                            <span className={`badge ${appt.consultation_type === 'video' ? 'badge-info' : 'badge-primary'}`}>
                                                {appt.consultation_type === 'video' ? '📹 Video' : '🏥 Clinic'}
                                            </span>
                                        </td>
                                        <td>
                                            <select
                                                className="input"
                                                value={appt.status}
                                                onChange={e => handleStatusChange(appt.id, e.target.value)}
                                                style={{ fontSize: '0.8rem', padding: '0.4rem 0.6rem', minWidth: '120px' }}
                                            >
                                                {Object.entries(APPOINTMENT_STATUSES).map(([key, val]) => (
                                                    <option key={key} value={key}>{val.label}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td>
                                            <Link to={`/doctor/patients/${appt.id}`} className="btn btn-secondary btn-sm">View</Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
