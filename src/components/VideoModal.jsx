import { useEffect, useRef, useState } from 'react';
import { X, Video, Mic, MicOff, VideoOff, PhoneOff } from 'lucide-react';
import { VideoCallIllustration } from './Illustrations';

export default function VideoModal({ isOpen, onClose }) {
    const [muted, setMuted] = useState(false);
    const [videoOn, setVideoOn] = useState(true);
    const overlayRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (e.target === overlayRef.current) onClose?.();
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div ref={overlayRef} style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0, 30, 80, 0.7)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
        }}>
            <div className="card animate-fade-in" style={{
                borderRadius: 24, padding: 32, maxWidth: 560, width: '100%',
                boxShadow: '0 24px 80px rgba(0, 102, 255, 0.25)',
            }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <div>
                        <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: '#1a2340', fontFamily: 'Poppins, sans-serif' }}>Video Consultation</h2>
                        <p style={{ fontSize: '0.85rem', color: '#4a5568', marginTop: 2, fontWeight: 500 }}>Secure encrypted session</p>
                    </div>
                    <button onClick={onClose} style={{ background: '#F0F5FF', border: 'none', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#4a5568', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#EBF2FF'; e.currentTarget.style.color = '#0066FF'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#F0F5FF'; e.currentTarget.style.color = '#4a5568'; }}>
                        <X size={18} />
                    </button>
                </div>

                {/* Video area */}
                <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 24, border: '2px solid #EBF2FF', background: '#F8FAFC' }}>
                    <VideoCallIllustration />
                </div>

                {/* Session info */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
                    {['🔒 End-to-End Encrypted', '⚡ HD Quality', '📱 Mobile Ready'].map(f => (
                        <span key={f} style={{ fontSize: '0.75rem', color: '#4a5568', background: '#F0F5FF', padding: '6px 12px', borderRadius: 99, fontWeight: 600 }}>{f}</span>
                    ))}
                </div>

                {/* Controls */}
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
                    <button onClick={() => setMuted(m => !m)} style={{
                        width: 48, height: 48, borderRadius: 14,
                        background: muted ? '#FEE2E2' : '#F0F5FF',
                        border: `1px solid ${muted ? '#FCA5A5' : '#E2E8F0'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: muted ? '#DC2626' : '#4a5568', transition: 'all 0.2s',
                    }} onMouseEnter={e => {
                        if (!muted) { e.currentTarget.style.background = '#EBF2FF'; e.currentTarget.style.color = '#0066FF'; }
                    }} onMouseLeave={e => {
                        if (!muted) { e.currentTarget.style.background = '#F0F5FF'; e.currentTarget.style.color = '#4a5568'; }
                    }}>
                        {muted ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>

                    <button onClick={() => setVideoOn(v => !v)} style={{
                        width: 48, height: 48, borderRadius: 14,
                        background: !videoOn ? '#FEE2E2' : '#F0F5FF',
                        border: `1px solid ${!videoOn ? '#FCA5A5' : '#E2E8F0'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: !videoOn ? '#DC2626' : '#4a5568', transition: 'all 0.2s',
                    }} onMouseEnter={e => {
                        if (videoOn) { e.currentTarget.style.background = '#EBF2FF'; e.currentTarget.style.color = '#0066FF'; }
                    }} onMouseLeave={e => {
                        if (videoOn) { e.currentTarget.style.background = '#F0F5FF'; e.currentTarget.style.color = '#4a5568'; }
                    }}>
                        {!videoOn ? <VideoOff size={20} /> : <Video size={20} />}
                    </button>

                    <button onClick={onClose} className="btn-danger" style={{
                        flex: 1, height: 48, borderRadius: 14, fontSize: '0.95rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    }}>
                        <PhoneOff size={18} /> End Call
                    </button>
                </div>
            </div>
        </div>
    );
}
