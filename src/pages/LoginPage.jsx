import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Eye, EyeOff, Lock, Mail, Stethoscope, User } from 'lucide-react';

export default function LoginPage() {
    const { login } = useApp();
    const navigate = useNavigate();
    const [role, setRole] = useState('patient');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!email) e.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email';
        if (!password) e.password = 'Password is required';
        else if (password.length < 6) e.password = 'Min 6 characters';
        return e;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        setLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        login(email, password, role);
        navigate(role === 'doctor' ? '/pro/dashboard' : '/');
    };

    return (
        <div className="page-bg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative' }}>
            {/* Decorative blobs */}
            <div className="blob animate-blob" style={{ width: 400, height: 400, top: -100, right: -100, background: '#3385FF' }} />
            <div className="blob animate-blob" style={{ width: 300, height: 300, bottom: -80, left: -80, background: '#00B4D8', animationDelay: '3s' }} />

            {/* Login Card */}
            <div className="card animate-fade-in" style={{ padding: '40px 40px', width: '100%', maxWidth: 460, position: 'relative', zIndex: 10 }}>

                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: '#0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(0, 102, 255, 0.25)' }}>
                        <svg viewBox="0 0 24 24" fill="none" style={{ width: 30, height: 30 }}>
                            <rect x="10" y="4" width="4" height="16" rx="2" fill="white" />
                            <rect x="4" y="10" width="16" height="4" rx="2" fill="white" />
                        </svg>
                    </div>
                    <h1 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: 4, fontFamily: 'Poppins, sans-serif', color: '#1a2340' }}>
                        Welcome to MediConsult
                    </h1>
                    <p style={{ fontSize: '0.9rem', color: '#718096', fontWeight: 500 }}>Sign in to access your health portal</p>
                </div>

                {/* Role toggle */}
                <div style={{ display: 'flex', background: '#F0F5FF', borderRadius: 12, padding: 6, marginBottom: 24, border: '1px solid #EBF2FF' }}>
                    {[
                        { value: 'patient', icon: User, label: 'Patient Area' },
                        { value: 'doctor', icon: Stethoscope, label: 'Doctor Hub' },
                    ].map(({ value, icon: Icon, label }) => (
                        <button key={value} onClick={() => setRole(value)}
                            style={{
                                flex: 1, padding: '10px 0', borderRadius: 8, border: 'none', cursor: 'pointer',
                                fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                background: role === value ? '#ffffff' : 'transparent',
                                color: role === value ? '#0066FF' : '#718096',
                                boxShadow: role === value ? '0 4px 12px rgba(0, 102, 255, 0.1)' : 'none',
                            }}>
                            <Icon size={16} strokeWidth={2.5} /> {label}
                        </button>
                    ))}
                </div>

                {/* Google Auth Button (Available for Both) */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;
                        const domain = import.meta.env.VITE_COGNITO_DOMAIN;
                        const redirect = encodeURIComponent(window.location.origin);
                        // Save the selected role in localStorage so we know when they come back
                        localStorage.setItem('pending_role', role);
                        window.location.href = `${domain}/oauth2/authorize?identity_provider=Google&redirect_uri=${redirect}&response_type=token&client_id=${clientId}&scope=email+openid`;
                    }}
                    style={{
                        width: '100%', padding: '12px 0', borderRadius: 12, border: '1px solid #E2E8F0', background: '#ffffff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 24,
                        cursor: 'pointer', fontWeight: 700, fontSize: '0.95rem', color: '#4a5568', transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                    onMouseLeave={e => e.currentTarget.style.background = '#ffffff'}
                >
                    <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Sign in with Google
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
                    <span style={{ fontSize: '0.8rem', color: '#718096', fontWeight: 600 }}>OR</span>
                    <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {/* Email */}
                    <div>
                        <label style={{ fontSize: '0.85rem', color: '#4a5568', marginBottom: 8, display: 'block', fontWeight: 700 }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#718096' }} />
                            <input
                                type="email"
                                value={email}
                                onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); }}
                                placeholder={role === 'doctor' ? 'doctor@hospital.com' : 'patient@email.com'}
                                className="input-field"
                                style={{ paddingLeft: 46, borderColor: errors.email ? '#DC2626' : undefined }}
                            />
                        </div>
                        {errors.email && <p style={{ fontSize: '0.8rem', color: '#DC2626', marginTop: 6, fontWeight: 500 }}>{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label style={{ fontSize: '0.85rem', color: '#4a5568', marginBottom: 8, display: 'block', fontWeight: 700 }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#718096' }} />
                            <input
                                type={showPw ? 'text' : 'password'}
                                value={password}
                                onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
                                placeholder="••••••••"
                                className="input-field"
                                style={{ paddingLeft: 46, paddingRight: 46, borderColor: errors.password ? '#DC2626' : undefined }}
                            />
                            <button type="button" onClick={() => setShowPw(p => !p)}
                                style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}>
                                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && <p style={{ fontSize: '0.8rem', color: '#DC2626', marginTop: 6, fontWeight: 500 }}>{errors.password}</p>}
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.85rem', color: '#0066FF', cursor: 'pointer', fontWeight: 700 }}>Forgot password?</span>
                    </div>

                    <button type="submit" className="btn-primary"
                        style={{ padding: '14px 0', fontSize: '1.05rem', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', marginTop: 8 }}
                        disabled={loading}>
                        {loading ? (
                            <svg className="animate-spin" style={{ width: 22, height: 22 }} viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" fill="none" />
                                <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
                            </svg>
                        ) : `Sign In as ${role === 'doctor' ? 'Doctor' : 'Patient'} →`}
                    </button>

                    <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#718096', fontWeight: 500, marginTop: 8 }}>
                        Don't have an account?{' '}
                        <span onClick={() => navigate('/register')} style={{ color: '#0066FF', cursor: 'pointer', fontWeight: 800 }}>Sign up free</span>
                    </p>
                </form>
            </div>
        </div>
    );
}
