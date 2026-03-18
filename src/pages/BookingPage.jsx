import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { doctors, timeSlots } from '../data/data';
import toast from 'react-hot-toast';

function Calendar({ onSelect, selectedDate }) {
    const [date, setDate] = useState(new Date('2026-03-01'));
    const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    const handlePrev = () => setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1));
    const handleNext = () => setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1));

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(<div key={`e-${i}`} />);
    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = i === 17 && date.getMonth() === 2 && date.getFullYear() === 2026;
        const isPast = i < 17 && date.getMonth() <= 2 && date.getFullYear() <= 2026;
        const isSelected = selectedDate === i;

        cells.push(
            <div key={i} onClick={() => !isPast && onSelect(i)}
                className={`cal-cell ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${isPast ? 'disabled' : ''}`}>
                {i}
            </div>
        );
    }

    return (
        <div style={{ background: '#F8FAFC', padding: 20, borderRadius: 16, border: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <button onClick={handlePrev} style={{ background: 'white', border: '1px solid #CBD5E1', borderRadius: 8, padding: 6, cursor: 'pointer', display: 'flex' }}><ChevronLeft size={18} color="#4a5568" /></button>
                <h4 style={{ fontWeight: 800, fontSize: '1.05rem', color: '#1a2340', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{months[date.getMonth()]} {date.getFullYear()}</h4>
                <button onClick={handleNext} style={{ background: 'white', border: '1px solid #CBD5E1', borderRadius: 8, padding: 6, cursor: 'pointer', display: 'flex' }}><ChevronRight size={18} color="#4a5568" /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, textAlign: 'center', marginBottom: 12 }}>
                {dayNames.map(d => <div key={d} style={{ fontSize: '0.75rem', color: '#718096', fontWeight: 700 }}>{d}</div>)}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
                {cells}
            </div>
        </div>
    );
}

export default function BookingPage() {
    const { doctorId } = useParams();
    const navigate = useNavigate();
    const { addBooking, fetchDoctors } = useApp();

    const [doc, setDoc] = useState(null);
    const [loadingInfo, setLoadingInfo] = useState(true);

    useMemo; // Kept just in case we need it later, though it's technically unused now
    
    useEffect(() => {
        let mounted = true;
        const loadDoc = async () => {
            const fetchedDocs = await fetchDoctors();
            if (mounted) {
                setDoc(fetchedDocs.find(d => String(d.id) === String(doctorId)));
                setLoadingInfo(false);
            }
        };
        loadDoc();
        return () => { mounted = false; };
    }, [doctorId, fetchDoctors]);

    const [date, setDate] = useState(null);
    const [time, setTime] = useState(null);
    const [loading, setLoading] = useState(false);

    if (loadingInfo) return <div className="section-white" style={{ padding: 60, textAlign: 'center', color: '#1a2340', fontWeight: 800, fontSize: '1.5rem' }}>Loading doctor details...</div>;
    if (!doc) return <div className="section-white" style={{ padding: 60, textAlign: 'center', color: '#1a2340', fontWeight: 800, fontSize: '2rem' }}>Doctor not found</div>;

    const handleConfirm = async () => {
        setLoading(true);
        await new Promise(r => setTimeout(r, 1200));
        setLoading(false);

        addBooking({
            doctorId: doc.id,
            doctorName: doc.name,
            specialization: doc.specialization,
            date: `March ${date}, 2026`,
            time,
            status: 'pending' // pending approval
        });

        toast.success('Booking request sent successfully!');
        navigate('/my-bookings');
    };

    return (
        <div className="section-white" style={{ minHeight: 'calc(100vh - 70px)', padding: '40px 24px 80px' }}>
            <div style={{ maxWidth: 1000, margin: '0 auto' }}>

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'white', border: '1px solid #CBD5E1', borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }} onMouseEnter={e => e.currentTarget.style.borderColor = '#0066FF'}>
                        <ChevronLeft size={20} color="#1a2340" />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: '#1a2340', lineHeight: 1.2 }}>Book Appointment</h1>
                        <p style={{ color: '#4a5568', fontSize: '0.95rem', fontWeight: 500 }}>Select a date and time for your consultation</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: 32, alignItems: 'start' }}>
                    {/* Main flow */}
                    <div className="card" style={{ padding: 32 }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 20, color: '#1a2340', display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 28, height: 28, borderRadius: 8, background: '#EBF2FF', color: '#0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>1</div>
                            Select Date
                        </h3>
                        <Calendar selectedDate={date} onSelect={(d) => { setDate(d); setTime(null); }} />

                        {date && (
                            <div className="animate-fade-in" style={{ marginTop: 40 }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 20, color: '#1a2340', display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div style={{ width: 28, height: 28, borderRadius: 8, background: '#EBF2FF', color: '#0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>2</div>
                                    Select Time
                                </h3>
                                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                    {timeSlots.map(t => (
                                        <button key={t} onClick={() => setTime(t)} className={`slot-pill ${time === t ? 'selected' : ''}`}>
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {date && time && (
                            <div className="animate-fade-in" style={{ marginTop: 40, padding: 24, background: '#F8FAFC', borderRadius: 16, border: '1px solid #E2E8F0' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                                    <CheckCircle2 size={32} color="#16A34A" style={{ flexShrink: 0 }} />
                                    <div>
                                        <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a2340', marginBottom: 6 }}>Ready to Confirm</h4>
                                        <p style={{ fontSize: '0.9rem', color: '#4a5568', lineHeight: 1.5, fontWeight: 500 }}>
                                            You are booking a consultation with <strong style={{ color: '#0066FF' }}>{doc.name}</strong> on <strong style={{ color: '#0066FF' }}>March {date}, 2026</strong> at <strong style={{ color: '#0066FF' }}>{time}</strong>.
                                        </p>

                                        <button className="btn-primary" onClick={handleConfirm} disabled={loading}
                                            style={{ marginTop: 24, padding: '14px 32px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                                            {loading ? 'Confirming...' : 'Confirm Booking →'}
                                        </button>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, fontSize: '0.75rem', color: '#718096', fontWeight: 600 }}>
                                            <ShieldAlert size={14} />
                                            Free cancellation up to 24 hours before
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Doc Summary Side-card */}
                    <div className="card" style={{ padding: 24, position: 'sticky', top: 90 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #E2E8F0' }}>
                            <div style={{ width: 72, height: 72, borderRadius: 20, background: '#EBF2FF', border: '2px solid #0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: '#0066FF', flexShrink: 0 }}>
                                {doc.initials}
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1a2340', marginBottom: 4 }}>{doc.name}</h3>
                                <p style={{ fontSize: '0.85rem', color: '#0066FF', fontWeight: 700 }}>{doc.specialization}</p>
                                <p style={{ fontSize: '0.8rem', color: '#718096', marginTop: 4, fontWeight: 500 }}>★ {doc.rating} ({doc.reviews} reviews)</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                                <span style={{ color: '#4a5568' }}>Consultation Fee</span>
                                <span style={{ color: '#1a2340', fontWeight: 800 }}>{doc.fee}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                                <span style={{ color: '#4a5568' }}>Duration</span>
                                <span style={{ color: '#1a2340', fontWeight: 800 }}>30 mins</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                                <span style={{ color: '#4a5568' }}>Hospital</span>
                                <span style={{ color: '#1a2340', fontWeight: 800, textAlign: 'right', maxWidth: '60%' }}>{doc.hospital}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: minmax"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
