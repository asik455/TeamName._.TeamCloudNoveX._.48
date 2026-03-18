import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';
import { RequestCard } from '../components/Cards';
import { UserCheck, UserX, Clock, Filter } from 'lucide-react';

export default function DoctorBookings() {
    const { requests, updateRequestStatus } = useApp();
    const [activeTab, setActiveTab] = useState('All');

    const filtered = activeTab === 'All' ? requests : requests.filter(r => r.status === activeTab.toLowerCase());

    const tabs = ['All', 'Pending', 'Approved', 'Rejected'];

    const stats = [
        { label: 'Pending', count: requests.filter(r => r.status === 'pending').length, color: '#F59E0B', icon: Clock, bg: '#FEF3C7' },
        { label: 'Approved', count: requests.filter(r => r.status === 'approved').length, color: '#16A34A', icon: UserCheck, bg: '#DCFCE7' },
        { label: 'Declined', count: requests.filter(r => r.status === 'rejected').length, color: '#DC2626', icon: UserX, bg: '#FEE2E2' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)', background: '#F0F5FF' }}>
            <Sidebar />
            <main style={{ flex: 1, padding: '36px 32px 60px', overflow: 'auto' }}>

                {/* Header */}
                <div style={{ marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
                    <div>
                        <h1 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: '#1a2340', marginBottom: 6 }}>
                            Booking <span style={{ color: '#0066FF' }}>Requests</span>
                        </h1>
                        <p style={{ color: '#4a5568', fontSize: '0.95rem', fontWeight: 500 }}>Review and manage your patient appointments</p>
                    </div>

                    <div style={{ display: 'flex', gap: 12 }}>
                        {stats.map(s => (
                            <div key={s.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderRadius: 16 }}>
                                <div style={{ width: 36, height: 36, borderRadius: 10, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <s.icon size={18} style={{ color: s.color }} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: '#718096', fontWeight: 700, textTransform: 'uppercase' }}>{s.label}</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a2340', lineHeight: 1 }}>{s.count}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Filters */}
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px', borderRadius: 16, marginBottom: 24, overflowX: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#4a5568', paddingRight: 16, borderRight: '1px solid #E2E8F0', flexShrink: 0 }}>
                        <Filter size={18} /> <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Filter:</span>
                    </div>
                    {tabs.map(t => (
                        <button key={t} onClick={() => setActiveTab(t)}
                            style={{
                                padding: '8px 20px', borderRadius: 99, border: 'none', cursor: 'pointer',
                                fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.2s', whiteSpace: 'nowrap',
                                background: activeTab === t ? '#0066FF' : '#EBF2FF',
                                color: activeTab === t ? 'white' : '#0066FF',
                            }}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Requests Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
                    {filtered.length === 0 ? (
                        <div className="card" style={{ gridColumn: '1 / -1', padding: '60px 20px', textAlign: 'center', borderRadius: 24 }}>
                            <div style={{ width: 64, height: 64, borderRadius: 20, background: '#F0F5FF', color: '#0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                <Clock size={32} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a2340', marginBottom: 8 }}>No requests found</h3>
                            <p style={{ color: '#718096', fontSize: '0.95rem', fontWeight: 500 }}>You don't have any booking requests matching this status.</p>
                        </div>
                    ) : (
                        filtered.map(r => (
                            <RequestCard
                                key={r.id}
                                request={r}
                                onAccept={id => updateRequestStatus(id, 'approved')}
                                onReject={id => updateRequestStatus(id, 'rejected')}
                            />
                        ))
                    )}
                </div>
            </main>

            <style>{`
        @media (max-width: 900px) {
          main > div:first-child > div:last-child { display: none !important; }
        }
      `}</style>
        </div>
    );
}
