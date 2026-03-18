import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Bell, Menu, X, LogOut, User, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
    const { user, role, logout, notifications, unreadCount, markAllRead } = useApp();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const notifRef = useRef(null);
    const profileRef = useRef(null);

    useEffect(() => {
        function handler(e) {
            if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
        }
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleLogout = () => { logout(); navigate('/login'); };

    const navLinks = user
        ? role === 'doctor'
            ? [
                { to: '/pro/dashboard', label: 'Dashboard' },
                { to: '/pro/bookings', label: 'Requests' },
                { to: '/pro/availability', label: 'Availability' },
            ]
            : [
                { to: '/', label: 'Home' },
                { to: '/browse', label: 'Browse Doctors' },
                { to: '/my-bookings', label: 'My Bookings' },
            ]
        : [
            { to: '/', label: 'Home' },
            { to: '/login', label: 'Sign In' },
        ];

    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 100,
            background: '#0066FF',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        }}>
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 70, gap: 24 }}>

                {/* Logo */}
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: 10,
                        background: '#ffffff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <svg viewBox="0 0 24 24" fill="none" style={{ width: 22, height: 22 }}>
                            <rect x="10" y="4" width="4" height="16" rx="2" fill="#0066FF" />
                            <rect x="4" y="10" width="16" height="4" rx="2" fill="#0066FF" />
                        </svg>
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'Poppins, sans-serif', color: '#ffffff' }}>
                        MediConsult
                    </span>
                </Link>

                {/* Desktop nav links */}
                <div style={{ display: 'flex', gap: 8, marginLeft: 24, flex: 1 }} className="hide-mobile">
                    {navLinks.map(l => (
                        <Link key={l.to} to={l.to}
                            className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}>
                            {l.label}
                        </Link>
                    ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 'auto' }}>
                    {user && (
                        <>
                            {/* Notification Bell */}
                            <div ref={notifRef} style={{ position: 'relative' }}>
                                <button onClick={() => { setNotifOpen(o => !o); markAllRead(); }}
                                    style={{
                                        background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 50,
                                        width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        cursor: 'pointer', color: '#ffffff', position: 'relative', transition: 'all 0.2s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                                >
                                    <Bell size={18} />
                                    {unreadCount > 0 && (
                                        <span className="notif-badge">{unreadCount}</span>
                                    )}
                                </button>

                                {notifOpen && (
                                    <div className="card" style={{
                                        position: 'absolute', right: 0, top: 48,
                                        width: 320, padding: 16, zIndex: 200,
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, alignItems: 'center' }}>
                                            <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1a2340' }}>Notifications</span>
                                            <span style={{ fontSize: '0.8rem', color: '#0066FF', cursor: 'pointer', fontWeight: 600 }}>Mark all read</span>
                                        </div>
                                        {notifications.slice(0, 5).map(n => (
                                            <div key={n.id} style={{
                                                padding: '12px 14px', borderRadius: 12, marginBottom: 8,
                                                background: n.read ? 'transparent' : '#EBF2FF',
                                                display: 'flex', gap: 12, alignItems: 'flex-start',
                                            }}>
                                                <div style={{
                                                    width: 8, height: 8, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                                                    background: n.type === 'success' ? '#16A34A' : n.type === 'error' ? '#DC2626' : '#F59E0B',
                                                }} />
                                                <div>
                                                    <p style={{ fontSize: '0.85rem', color: '#1a2340', lineHeight: 1.4, fontWeight: n.read ? 500 : 600 }}>{n.text}</p>
                                                    <p style={{ fontSize: '0.75rem', color: '#718096', marginTop: 4 }}>{n.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Profile dropdown */}
                            <div ref={profileRef} style={{ position: 'relative' }}>
                                <button onClick={() => setProfileOpen(o => !o)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 10,
                                        background: 'rgba(255,255,255,0.15)', border: 'none',
                                        borderRadius: 99, padding: '6px 16px 6px 6px', cursor: 'pointer', transition: 'all 0.2s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                                >
                                    <div style={{
                                        width: 30, height: 30, borderRadius: '50%', background: '#ffffff',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '0.8rem', fontWeight: 800, color: '#0066FF',
                                    }}>
                                        {user.name?.charAt(0)}
                                    </div>
                                    <span style={{ fontSize: '0.9rem', color: '#ffffff', fontWeight: 600, maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</span>
                                    <ChevronDown size={14} style={{ color: '#ffffff', opacity: 0.8 }} />
                                </button>

                                {profileOpen && (
                                    <div className="card" style={{
                                        position: 'absolute', right: 0, top: 48,
                                        width: 180, padding: 8, zIndex: 200,
                                    }}>
                                        <Link to="/profile" style={{ textDecoration: 'none' }}>
                                            <button className="sidebar-link" style={{ width: '100%', fontSize: '0.9rem' }}>
                                                <User size={16} /> Profile
                                            </button>
                                        </Link>
                                        <div style={{ height: 1, background: '#E2E8F0', margin: '4px 0' }} />
                                        <button className="sidebar-link" onClick={handleLogout} style={{ width: '100%', fontSize: '0.9rem', color: '#DC2626' }}>
                                            <LogOut size={16} /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {!user && (
                        <Link to="/login" style={{ textDecoration: 'none' }}>
                            <button className="btn-white" style={{ padding: '8px 24px', fontSize: '0.9rem' }}>
                                Join Now
                            </button>
                        </Link>
                    )}

                    {/* Mobile menu toggle */}
                    <button onClick={() => setMobileOpen(o => !o)}
                        style={{ display: 'none', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 8, padding: 8, color: '#ffffff', cursor: 'pointer' }}
                        className="mobile-menu-btn">
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div style={{ background: '#0052CC', padding: '16px 24px' }}>
                    {navLinks.map(l => (
                        <Link key={l.to} to={l.to}
                            onClick={() => setMobileOpen(false)}
                            style={{ textDecoration: 'none', display: 'block', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'white', fontWeight: 500 }}>
                            {l.label}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
