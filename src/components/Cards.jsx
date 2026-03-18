import { Star, MapPin } from 'lucide-react';

function Stars({ rating }) {
    return (
        <span style={{ display: 'inline-flex', gap: 2 }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={14} fill={i <= Math.round(rating) ? '#F59E0B' : 'none'}
                    stroke={i <= Math.round(rating) ? '#F59E0B' : '#CBD5E1'} />
            ))}
        </span>
    );
}

export function DoctorCard({ doctor, onBook }) {
    return (
        <div className="card card-hover" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Avatar & Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div style={{
                    width: 60, height: 60, borderRadius: 16,
                    background: '#EBF2FF', border: '1.5px solid #0066FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.25rem', fontWeight: 800, color: '#0066FF', flexShrink: 0,
                }}>
                    {doctor.initials}
                </div>
                <div style={{ flex: 1, minWidth: 0, paddingTop: 4 }}>
                    <h3 style={{ fontWeight: 800, fontSize: '1.05rem', color: '#1a2340', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{doctor.name}</h3>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0066FF', background: '#EBF2FF', padding: '4px 12px', borderRadius: 99 }}>{doctor.specialization}</span>
                </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.85rem', color: '#4a5568', background: '#F8FAFC', padding: '12px', borderRadius: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Stars rating={doctor.rating} />
                    <span style={{ marginLeft: 6, fontWeight: 700, color: '#1a2340' }}>{doctor.rating}</span>
                </div>
                <div style={{ width: 1, height: 16, background: '#CBD5E1' }} />
                <span style={{ fontWeight: 500 }}>{doctor.experience}</span>
                <div style={{ width: 1, height: 16, background: '#CBD5E1' }} />
                <span style={{ color: '#0066FF', fontWeight: 800 }}>{doctor.fee}</span>
            </div>

            {/* Hospital */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: '#718096', fontWeight: 500 }}>
                <MapPin size={16} style={{ color: '#0066FF' }} /> {doctor.hospital}
            </div>

            {/* Action */}
            <button className="btn-primary" onClick={() => onBook?.(doctor)}
                style={{ width: '100%', padding: '12px 0', fontSize: '0.95rem', marginTop: 4, opacity: doctor.available !== false ? 1 : 0.5 }}
                disabled={doctor.available === false}>
                {doctor.available !== false ? 'Book Appointment' : 'Not Available'}
            </button>
        </div>
    );
}

export function StatCard({ label, value, icon: Icon, color = '#0066FF', sub }) {
    return (
        <div className="card card-hover" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{
                    width: 48, height: 48, borderRadius: 14,
                    background: color === '#0066FF' ? '#EBF2FF' : color === '#16A34A' ? '#DCFCE7' : color === '#DC2626' ? '#FEE2E2' : color === '#F59E0B' ? '#FEF3C7' : '#EDE9FE',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color,
                }}>
                    <Icon size={24} strokeWidth={2.5} />
                </div>
            </div>
            <p style={{ fontSize: '2.2rem', fontWeight: 900, color: '#1a2340', lineHeight: 1, marginBottom: 8 }}>{value}</p>
            <p style={{ fontSize: '0.9rem', color: '#4a5568', fontWeight: 600 }}>{label}</p>
            {sub && <p style={{ fontSize: '0.8rem', color: '#718096', marginTop: 6 }}>{sub}</p>}
        </div>
    );
}

export function SkeletonCard() {
    return (
        <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                <div className="skeleton" style={{ width: 60, height: 60, borderRadius: 16, flexShrink: 0 }} />
                <div style={{ flex: 1, paddingTop: 6 }}>
                    <div className="skeleton" style={{ height: 18, width: '80%', marginBottom: 10 }} />
                    <div className="skeleton" style={{ height: 14, width: '50%' }} />
                </div>
            </div>
            <div className="skeleton" style={{ height: 40, width: '100%', borderRadius: 12, marginBottom: 16 }} />
            <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 20 }} />
            <div className="skeleton" style={{ height: 44, width: '100%', borderRadius: 10 }} />
        </div>
    );
}

export function BookingCard({ booking, onCancel, onJoin }) {
    const statusMap = {
        pending: { label: 'Pending', cls: 'badge-pending' },
        approved: { label: 'Approved', cls: 'badge-approved' },
        rejected: { label: 'Rejected', cls: 'badge-rejected' },
        completed: { label: 'Completed', cls: 'badge-completed' },
    };
    const s = statusMap[booking.status] || statusMap.pending;

    return (
        <div className="card card-hover" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: '#EBF2FF', border: '1.5px solid #0066FF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', fontWeight: 800, color: '#0066FF', flexShrink: 0,
            }}>
                {booking.doctorName?.charAt(4) || 'D'}
            </div>

            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <p style={{ fontWeight: 800, color: '#1a2340', fontSize: '1.1rem' }}>{booking.doctorName}</p>
                    <span className={s.cls} style={{ fontSize: '0.75rem', fontWeight: 700, padding: '4px 12px', borderRadius: 99 }}>{s.label}</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#4a5568', fontWeight: 500, marginBottom: 10 }}>{booking.specialization}</p>

                <div style={{ display: 'flex', gap: 20, fontSize: '0.85rem', color: '#718096', fontWeight: 500, background: '#F8FAFC', padding: '10px 14px', borderRadius: 10 }}>
                    <span>📅 {booking.date}</span>
                    <span>⏰ {booking.time}</span>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 140 }}>
                {booking.status === 'approved' && (
                    <button className="btn-success" onClick={() => onJoin?.(booking)}
                        style={{ padding: '10px 20px', fontSize: '0.85rem', width: '100%' }}>
                        Join Call
                    </button>
                )}
                {(booking.status === 'pending' || booking.status === 'approved') && (
                    <button className="btn-danger" onClick={() => onCancel?.(booking.id)}
                        style={{ padding: '10px 20px', fontSize: '0.85rem', width: '100%', background: 'transparent', color: '#DC2626', border: '1.5px solid #DC2626' }}>
                        Cancel
                    </button>
                )}
            </div>
        </div>
    );
}

export function RequestCard({ request, onAccept, onReject }) {
    const statusMap = {
        pending: { label: 'Pending', cls: 'badge-pending' },
        approved: { label: 'Approved', cls: 'badge-approved' },
        rejected: { label: 'Rejected', cls: 'badge-rejected' },
    };
    const s = statusMap[request.status] || statusMap.pending;

    return (
        <div className="card card-hover" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
                <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: '#F0F5FF', border: '1px solid #CBD5E1',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem', fontWeight: 800, color: '#4a5568', flexShrink: 0,
                }}>
                    {request.patientInitials}
                </div>
                <div style={{ flex: 1, minWidth: 0, paddingTop: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                        <p style={{ fontWeight: 800, color: '#1a2340', fontSize: '1.05rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{request.patientName}</p>
                        <span className={s.cls} style={{ fontSize: '0.75rem', fontWeight: 700, padding: '4px 12px', borderRadius: 99 }}>{s.label}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 16, fontSize: '0.85rem', color: '#4a5568', fontWeight: 500 }}>
                        <span>📅 {request.date}</span>
                        <span>⏰ {request.time}</span>
                    </div>
                </div>
            </div>

            <div style={{ background: '#F8FAFC', padding: '12px 16px', borderRadius: 12, marginBottom: 16, border: '1px solid #E2E8F0' }}>
                <p style={{ fontSize: '0.8rem', color: '#718096', fontWeight: 600, marginBottom: 4 }}>Reason for visit</p>
                <p style={{ fontSize: '0.9rem', color: '#1a2340', fontWeight: 500 }}>"{request.concern}"</p>
            </div>

            {request.status === 'pending' && (
                <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn-success" onClick={() => onAccept?.(request.id)} style={{ flex: 1, padding: '10px 0', fontSize: '0.9rem' }}>
                        Accept
                    </button>
                    <button className="btn-danger" onClick={() => onReject?.(request.id)} style={{ flex: 1, padding: '10px 0', fontSize: '0.9rem', background: 'transparent', color: '#DC2626', border: '1.5px solid #DC2626' }}>
                        Reject
                    </button>
                </div>
            )}
        </div>
    );
}
