import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, Clock, User, ChevronRight } from 'lucide-react';

const links = [
    { to: '/pro/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/pro/bookings', label: 'Booking Requests', icon: Calendar },
    { to: '/pro/availability', label: 'Availability', icon: Clock },
    { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <aside style={{
            width: 250,
            background: '#ffffff',
            borderRight: '1px solid rgba(0,0,0,0.06)',
            minHeight: 'calc(100vh - 70px)',
            padding: '24px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            flexShrink: 0,
            boxShadow: '4px 0 24px rgba(0,0,0,0.02)'
        }}>
            {/* Sidebar header */}
            <div style={{ padding: '8px 14px', marginBottom: 16 }}>
                <p style={{ fontSize: '0.75rem', color: '#718096', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Doctor Portal</p>
            </div>

            {links.map(({ to, label, icon: Icon }) => {
                const active = location.pathname === to;
                return (
                    <Link key={to} to={to} style={{ textDecoration: 'none' }}>
                        <div className={`sidebar-link ${active ? 'active' : ''}`}>
                            <Icon size={18} strokeWidth={active ? 2.5 : 2} />
                            <span>{label}</span>
                            {active && <ChevronRight size={16} style={{ marginLeft: 'auto', opacity: 0.8 }} />}
                        </div>
                    </Link>
                );
            })}

            {/* Stats mini card */}
            <div style={{ marginTop: 'auto', padding: 20, borderRadius: 16, background: '#F0F5FF', border: '1px solid #EBF2FF' }}>
                <p style={{ fontSize: '0.75rem', color: '#4a5568', marginBottom: 8, fontWeight: 600 }}>Daily Goal</p>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
                    <p style={{ fontSize: '2rem', fontWeight: 900, color: '#0066FF', lineHeight: 1 }}>3</p>
                    <p style={{ fontSize: '0.9rem', color: '#718096', marginBottom: 4, fontWeight: 500 }}>/ 5 sessions</p>
                </div>
                <div style={{ width: '100%', height: 6, background: 'rgba(0,102,255,0.1)', borderRadius: 99, marginTop: 12 }}>
                    <div style={{ width: '60%', height: '100%', background: '#0066FF', borderRadius: 99 }} />
                </div>
            </div>
        </aside>
    );
}
