import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookingCard, SkeletonCard } from '../components/Cards';
import VideoModal from '../components/VideoModal';
import { EmptyStateIllustration } from '../components/Illustrations';

export default function MyBookingsPage() {
    const { bookings, cancelBooking, isVideoOpen, setIsVideoOpen } = useApp();
    const [activeTab, setActiveTab] = useState('All');

    const filtered = activeTab === 'All' ? bookings : bookings.filter(b => b.status === activeTab.toLowerCase());

    const tabs = ['All', 'Pending', 'Approved', 'Rejected', 'Completed'];

    return (
        <div className="section-white" style={{ minHeight: 'calc(100vh - 70px)', padding: '40px 24px 80px' }}>
            <div style={{ maxWidth: 1000, margin: '0 auto' }}>

                {/* Header */}
                <div style={{ marginBottom: 32 }}>
                    <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: '#1a2340', marginBottom: 8 }}>
                        My <span style={{ color: '#0066FF' }}>Appointments</span>
                    </h1>
                    <p style={{ color: '#4a5568', fontSize: '1rem', fontWeight: 500 }}>Track and manage your upcoming consultations</p>
                </div>

                {/* Tabs */}
                <div className="card" style={{ display: 'flex', gap: 8, padding: 8, borderRadius: 16, marginBottom: 32, overflowX: 'auto' }}>
                    {tabs.map(t => (
                        <button key={t} onClick={() => setActiveTab(t)}
                            style={{
                                flex: 1, minWidth: 100, padding: '12px 16px', borderRadius: 12, border: 'none', cursor: 'pointer',
                                fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.2s', whiteSpace: 'nowrap',
                                background: activeTab === t ? '#0066FF' : 'transparent',
                                color: activeTab === t ? 'white' : '#4a5568',
                            }}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* List */}
                {bookings.length === 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20 }}>
                        {/* Show skeletons briefly before data loads */}
                        <SkeletonCard />
                        <SkeletonCard />
                    </div>
                ) : filtered.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20, animation: 'fadeIn 0.4s ease' }}>
                        {filtered.map(b => (
                            <BookingCard key={b.id} booking={b} onCancel={cancelBooking} onJoin={() => setIsVideoOpen(true)} />
                        ))}
                    </div>
                ) : (
                    <div className="card" style={{ textAlign: 'center', padding: '60px 20px', animation: 'fadeIn 0.4s ease', borderRadius: 24 }}>
                        <div style={{ width: 260, margin: '0 auto 24px', opacity: 0.8 }}>
                            <EmptyStateIllustration />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a2340', marginBottom: 8 }}>No {activeTab.toLowerCase()} bookings</h3>
                        <p style={{ color: '#718096', fontSize: '0.95rem', fontWeight: 500 }}>You don't have any appointments with this status.</p>
                    </div>
                )}
            </div>

            <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
        </div>
    );
}
