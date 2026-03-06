import { NavLink, Outlet } from 'react-router-dom';
import { FaChartBar, FaCalendarCheck, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

export default function DoctorLayout() {
    const { logout } = useAuth();

    const links = [
        { to: '/doctor', icon: <FaChartBar />, label: 'Dashboard', end: true },
        { to: '/doctor/appointments', icon: <FaCalendarCheck />, label: 'Appointments' },
        { to: '/doctor/patients', icon: <FaUsers />, label: 'Patients' },
    ];

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div style={{ marginBottom: 'var(--space-xl)' }}>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-primary)' }}>Clinic Dashboard</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Dr. Gomathi</div>
                </div>
                <div className="sidebar-title">Menu</div>
                <nav className="sidebar-nav">
                    {links.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                        >
                            <span className="sidebar-link-icon">{link.icon}</span>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
                <div style={{ marginTop: 'auto', paddingTop: 'var(--space-2xl)' }}>
                    <button onClick={logout} className="sidebar-link" style={{ width: '100%', color: 'var(--color-error)' }}>
                        <span className="sidebar-link-icon"><FaSignOutAlt /></span>
                        Logout
                    </button>
                </div>
            </aside>
            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
}
