import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarCheck, FaUsers, FaClipboardList, FaChartBar, FaClock, FaUserMd, FaArrowRight } from 'react-icons/fa';
import { format } from 'date-fns';
import { dashboardApi, appointmentsApi } from '../../services/api';

// Demo data for when API isn't connected
const DEMO_STATS = { today_appointments: 5, total_patients: 48, total_appointments: 156, pending_followups: 8 };
const DEMO_TODAY = [
    { id: '1', patient_name: 'Anitha Felicia', slot_start: '10:00', slot_end: '10:30', consultation_type: 'clinic', status: 'confirmed', patient_mobile: '9876543210' },
    { id: '2', patient_name: 'Rajkumar V.', slot_start: '10:30', slot_end: '11:00', consultation_type: 'video', status: 'booked', patient_mobile: '9876543211' },
    { id: '3', patient_name: 'Selvalakshmi S.', slot_start: '11:00', slot_end: '11:30', consultation_type: 'clinic', status: 'booked', patient_mobile: '9876543212' },
    { id: '4', patient_name: 'Sharma Sathish', slot_start: '17:00', slot_end: '17:30', consultation_type: 'clinic', status: 'confirmed', patient_mobile: '9876543213' },
    { id: '5', patient_name: 'Viswanathan D.', slot_start: '17:30', slot_end: '18:00', consultation_type: 'video', status: 'booked', patient_mobile: '9876543214' },
];

export default function Dashboard() {
    const [stats, setStats] = useState(DEMO_STATS);
    const [todayAppointments, setTodayAppointments] = useState(DEMO_TODAY);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            const [statsData, apptData] = await Promise.all([
                dashboardApi.getStats(),
                appointmentsApi.getAll(`date=${format(new Date(), 'yyyy-MM-dd')}`),
            ]);
            setStats(statsData);
            setTodayAppointments(apptData);
        } catch {
            // Use demo data
        }
    }

    function formatTime(time) {
        const [h, m] = time.split(':').map(Number);
        const period = h >= 12 ? 'PM' : 'AM';
        const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
        return `${hour}:${String(m).padStart(2, '0')} ${period}`;
    }

    return (
        <div>
            <div className="dashboard-header">
                <div>
                    <div className="dashboard-title">Welcome, Dr. Gomathi</div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                        {format(new Date(), 'EEEE, dd MMMM yyyy')}
                    </p>
                </div>
                <Link to="/doctor/appointments" className="btn btn-primary btn-sm">
                    View All Appointments <FaArrowRight />
                </Link>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                <div className="card stat-card">
                    <div className="stat-icon blue"><FaCalendarCheck /></div>
                    <div>
                        <div className="stat-value">{stats.today_appointments}</div>
                        <div className="stat-label">Today's Appointments</div>
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="stat-icon green"><FaUsers /></div>
                    <div>
                        <div className="stat-value">{stats.total_patients}</div>
                        <div className="stat-label">Total Patients</div>
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="stat-icon amber"><FaClipboardList /></div>
                    <div>
                        <div className="stat-value">{stats.total_appointments}</div>
                        <div className="stat-label">Total Appointments</div>
                    </div>
                </div>
                <div className="card stat-card">
                    <div className="stat-icon purple"><FaClock /></div>
                    <div>
                        <div className="stat-value">{stats.pending_followups}</div>
                        <div className="stat-label">Pending Follow-ups</div>
                    </div>
                </div>
            </div>

            {/* Today's Appointments */}
            <div className="card" style={{ padding: 'var(--space-xl)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                    <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700 }}>Today's Appointments</h3>
                    <span className="badge badge-primary">{todayAppointments.length} appointments</span>
                </div>
                <div className="data-table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Time</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todayAppointments.map(appt => (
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
                                    <td style={{ fontWeight: 500 }}>{formatTime(appt.slot_start)} - {formatTime(appt.slot_end)}</td>
                                    <td>
                                        <span className={`badge ${appt.consultation_type === 'video' ? 'badge-info' : 'badge-primary'}`}>
                                            {appt.consultation_type === 'video' ? '📹 Video' : '🏥 Clinic'}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`badge ${appt.status === 'confirmed' ? 'badge-success' : appt.status === 'booked' ? 'badge-warning' : 'badge-primary'}`}>
                                            {appt.status}
                                        </span>
                                    </td>
                                    <td>
                                        <Link to="/doctor/patients/1" className="btn btn-secondary btn-sm">View</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
