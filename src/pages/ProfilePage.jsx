import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Camera, Mail, User, Briefcase, Globe, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfilePage() {
    const { user, role } = useApp();
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        specialization: 'Cardiologist',
        phone: '+1 (555) 123-4567',
        bio: 'Dedicated healthcare professional committed to patient wellness and evidence-based care.',
        languages: 'English, Mandarin',
        hospital: 'MedCenter Prime',
        experience: '12 years',
    });
    const [saving, setSaving] = useState(false);
    const [avatarColor, setAvatarColor] = useState('#0066FF');

    const handleSave = async () => {
        setSaving(true);
        await new Promise(r => setTimeout(r, 900));
        setSaving(false);
        toast.success('Profile updated successfully!', { icon: '✅' });
    };

    const avatarColors = ['#0066FF', '#14b8a6', '#6366f1', '#f43f5e', '#f59e0b', '#8b5cf6', '#10b981'];

    return (
        <div className="section-white" style={{ minHeight: 'calc(100vh - 70px)', padding: '0 0 80px' }}>
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg, #0052CC 0%, #00B4D8 100%)', padding: '60px 24px 80px', position: 'relative', overflow: 'hidden' }}>
                <div className="blob animate-blob" style={{ width: 400, height: 400, top: -100, right: -100, background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ maxWidth: 840, margin: '0 auto', position: 'relative', zIndex: 10 }}>
                    <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: 'white', marginBottom: 10 }}>
                        My Profile
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', fontWeight: 500 }}>Manage your account information and preferences</p>
                </div>
            </div>

            <div style={{ maxWidth: 840, margin: '-50px auto 0', padding: '0 24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) 2fr', gap: 32, alignItems: 'start' }}>

                    {/* Avatar card */}
                    <div className="card" style={{ padding: 40, textAlign: 'center', position: 'relative', zIndex: 20 }}>
                        {/* Avatar circle */}
                        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 24 }}>
                            <div style={{
                                width: 120, height: 120, borderRadius: 32,
                                background: `${avatarColor}15`,
                                border: `4px solid ${avatarColor}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '2.5rem', fontWeight: 900, color: avatarColor,
                                margin: '0 auto', boxShadow: `0 12px 24px ${avatarColor}33`,
                            }}>
                                {form.name?.charAt(0) || 'U'}
                            </div>
                            <button style={{
                                position: 'absolute', bottom: -6, right: -6,
                                width: 36, height: 36, borderRadius: 12,
                                background: '#1a2340', color: 'white',
                                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', transition: 'transform 0.2s',
                            }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                                <Camera size={16} />
                            </button>
                        </div>

                        <h3 style={{ fontWeight: 900, fontSize: '1.2rem', color: '#1a2340', marginBottom: 6 }}>{form.name}</h3>
                        <p style={{ fontSize: '0.9rem', color: '#718096', marginBottom: 24, fontWeight: 500 }}>{form.email}</p>

                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: role === 'doctor' ? '#EBF2FF' : '#F0F5FF', border: `1px solid ${role === 'doctor' ? '#0066FF' : '#4a5568'}`, borderRadius: 99, padding: '6px 20px', marginBottom: 32 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: role === 'doctor' ? '#0066FF' : '#4a5568' }} />
                            <span style={{ fontSize: '0.85rem', color: role === 'doctor' ? '#0066FF' : '#4a5568', fontWeight: 700, textTransform: 'uppercase' }}>{role} Profile</span>
                        </div>

                        {/* Avatar color picker */}
                        <div>
                            <p style={{ fontSize: '0.8rem', color: '#718096', fontWeight: 700, marginBottom: 12, textTransform: 'uppercase' }}>Theme Color</p>
                            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                                {avatarColors.map(c => (
                                    <button key={c} onClick={() => setAvatarColor(c)} style={{
                                        width: 30, height: 30, borderRadius: '50%', background: c, border: `2px solid ${c === avatarColor ? '#1a2340' : 'transparent'}`, cursor: 'pointer',
                                        transition: 'transform 0.2s', padding: 2, backgroundClip: 'content-box',
                                    }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="card" style={{ padding: 40, position: 'relative', zIndex: 20 }}>
                        <h3 style={{ fontWeight: 900, fontSize: '1.4rem', color: '#1a2340', marginBottom: 24, borderBottom: '2px solid #F0F5FF', paddingBottom: 16 }}>Personal Information</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
                            {[
                                { key: 'name', label: 'Full Name', icon: User, placeholder: 'Your full name' },
                                { key: 'email', label: 'Email Address', icon: Mail, placeholder: 'your@email.com' },
                                { key: 'phone', label: 'Phone Number', icon: Globe, placeholder: '+1 (555) 000-0000' },
                                ...(role === 'doctor' ? [
                                    { key: 'specialization', label: 'Specialization', icon: Briefcase, placeholder: 'e.g. Cardiologist' },
                                    { key: 'hospital', label: 'Hospital / Clinic', icon: Globe, placeholder: 'Hospital name' },
                                    { key: 'experience', label: 'Experience', icon: Globe, placeholder: 'e.g. 10 years' },
                                    { key: 'languages', label: 'Languages', icon: Globe, placeholder: 'e.g. English, Hindi' },
                                ] : []),
                            ].map(({ key, label, icon: Icon, placeholder }) => (
                                <div key={key} style={{ gridColumn: key === 'bio' ? '1/-1' : 'auto' }}>
                                    <label style={{ fontSize: '0.85rem', color: '#4a5568', marginBottom: 8, display: 'block', fontWeight: 700 }}>{label}</label>
                                    <div style={{ position: 'relative' }}>
                                        <Icon size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#718096' }} />
                                        <input
                                            value={form[key] || ''}
                                            onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                                            placeholder={placeholder}
                                            className="input-field"
                                            style={{ paddingLeft: 46 }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Bio */}
                        <div style={{ marginTop: 24 }}>
                            <label style={{ fontSize: '0.85rem', color: '#4a5568', marginBottom: 8, display: 'block', fontWeight: 700 }}>Bio Summary</label>
                            <textarea
                                value={form.bio}
                                onChange={e => setForm(p => ({ ...p, bio: e.target.value }))}
                                rows={4}
                                placeholder="Tell patients about yourself…"
                                className="input-field"
                                style={{ padding: '16px 20px', resize: 'vertical' }}
                            />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 40, paddingTop: 32, borderTop: '2px solid #F0F5FF' }}>
                            <button className="btn-primary" onClick={handleSave} disabled={saving}
                                style={{ padding: '16px 40px', fontSize: '1.05rem', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
                                {saving ? (
                                    <svg className="animate-spin" style={{ width: 22, height: 22 }} viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" fill="none" />
                                        <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
                                    </svg>
                                ) : <Save size={20} />}
                                {saving ? 'Saving...' : 'Save Profile Changes'}
                            </button>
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
