import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserMd, FaEnvelope, FaLock, FaLeaf } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function DoctorLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { loginAsDoctor } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await loginAsDoctor(email, password);
            navigate('/doctor');
        } catch (err) {
            setError(err.message || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <div className="card login-card animate-in">
                <div style={{ marginBottom: 'var(--space-xl)' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-xl)', background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-lg)', color: 'white', fontSize: '1.5rem' }}>
                        <FaUserMd />
                    </div>
                    <h2>Doctor Login</h2>
                    <p className="login-subtitle">Sign in to access the clinic dashboard</p>
                </div>

                {error && (
                    <div style={{ background: '#fee2e2', color: '#dc2626', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-lg)', fontSize: '0.9rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group" style={{ marginBottom: 'var(--space-lg)', textAlign: 'left' }}>
                        <label className="input-label">
                            <FaEnvelope style={{ marginRight: '0.25rem' }} /> Email
                        </label>
                        <input
                            className="input"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            placeholder="doctor@varamclinic.com"
                            autoComplete="email"
                        />
                    </div>
                    <div className="input-group" style={{ marginBottom: 'var(--space-xl)', textAlign: 'left' }}>
                        <label className="input-label">
                            <FaLock style={{ marginRight: '0.25rem' }} /> Password
                        </label>
                        <input
                            className="input"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                            autoComplete="current-password"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p style={{ marginTop: 'var(--space-xl)', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    <FaLeaf style={{ marginRight: '0.25rem' }} />
                    Doctor accounts are created by the administrator
                </p>
            </div>
        </div>
    );
}
