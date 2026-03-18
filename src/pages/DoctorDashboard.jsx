import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';
import { StatCard, RequestCard } from '../components/Cards';
import { Users, CalendarCheck, Clock, TrendingUp, Sparkles } from 'lucide-react';
import { HealthDashboardSVG } from '../components/Illustrations';

export default function DoctorDashboard() {
    const { user, requests, updateRequestStatus } = useApp();
    const pendingRequests = requests.filter(r => r.status === 'pending');

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <main className="section-white" style={{ flex: 1, padding: '36px 32px 60px', overflow: 'auto' }}>

                {/* Header banner */}
                <div style={{ background: 'linear-gradient(135deg, #0066FF 0%, #0052CC 100%)', borderRadius: 24, padding: '36px 40px', marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, boxShadow: '0 12px 24px rgba(0, 102, 255, 0.2)' }}>
                    <div>
                        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: 'white', marginBottom: 8 }}>
                            Welcome back, <span style={{ color: '#EBF2FF' }}>Dr. {user?.name?.split(' ')[1] || 'Doctor'}</span>
                        </h1>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', fontWeight: 500 }}>You have {pendingRequests.length} pending appointment requests today.</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', padding: '12px 20px', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Sparkles size={22} style={{ color: '#0066FF' }} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', fontWeight: 700, textTransform: 'uppercase' }}>Daily Tip</p>
                            <p style={{ fontSize: '0.85rem', color: 'white', fontWeight: 600 }}>Review patient history before calls.</p>
                        </div>
                    </div>
                </div>

                {/* Stats grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
                    <StatCard label="Total Patients" value="1,248" icon={Users} color="#0066FF" sub="+12% from last month" />
                    <StatCard label="Pending Requests" value={pendingRequests.length} icon={Clock} color="#F59E0B" />
                    <StatCard label="Completed Sessions" value="84" icon={CalendarCheck} color="#16A34A" sub="This month" />
                    <StatCard label="Platform Rating" value="4.9" icon={TrendingUp} color="#7C3AED" sub="Based on 400+ reviews" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1.2fr)', gap: 32 }}>
                    {/* Chart placeholder */}
                    <div className="card" style={{ padding: 32 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', color: '#1a2340' }}>Patient Growth</h3>
                            <select style={{ background: '#F0F5FF', border: 'none', padding: '8px 16px', borderRadius: 10, color: '#0066FF', fontSize: '0.85rem', fontWeight: 700, outline: 'none' }}>
                                <option>Last 30 Days</option>
                                <option>This Year</option>
                            </select>
                        </div>
                        <div style={{ width: '100%', height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8FAFC', borderRadius: 16, border: '1px solid #E2E8F0' }}>
                            <HealthDashboardSVG />
                        </div>
                    </div>

                    {/* Pending Requests */}
                    <div className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', color: '#1a2340', display: 'flex', alignItems: 'center', gap: 10 }}>
                                Recent Requests
                                <span style={{ background: '#FEE2E2', color: '#DC2626', padding: '2px 8px', borderRadius: 6, fontSize: '0.75rem' }}>{pendingRequests.length}</span>
                            </h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1, overflowY: 'auto' }}>
                            {pendingRequests.slice(0, 3).map(r => (
                                <div key={r.id}>
                                    <RequestCard request={r} onAccept={id => updateRequestStatus(id, 'approved')} onReject={id => updateRequestStatus(id, 'rejected')} />
                                </div>
                            ))}
                            {pendingRequests.length === 0 && (
                                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#718096', fontSize: '0.9rem', fontWeight: 500, textAlign: 'center' }}>
                                    <div style={{ width: 48, height: 48, borderRadius: 16, background: '#F0F5FF', color: '#0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                                        <CalendarCheck size={24} />
                                    </div>
                                    <p>All caught up!</p>
                                    <p style={{ fontSize: '0.8rem', marginTop: 4 }}>No pending requests right now.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <style>{`
        @media (max-width: 1024px) {
          main > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
