import { Link } from 'react-router-dom';
import { Calendar, Bell, Video, ArrowRight, Shield, Zap } from 'lucide-react';
import { HeroIllustration } from '../components/Illustrations';
import { useApp } from '../context/AppContext';

function FeatureCard({ icon: Icon, title, desc, color }) {
    return (
        <div className="card card-hover" style={{ padding: 32, border: '1px solid #E2E8F0' }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: color === '#0066FF' ? '#EBF2FF' : color === '#16A34A' ? '#DCFCE7' : color === '#DC2626' ? '#FEE2E2' : color === '#F59E0B' ? '#FEF3C7' : '#EDE9FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color, marginBottom: 20 }}>
                <Icon size={28} strokeWidth={2.5} />
            </div>
            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: 10, color: '#1a2340' }}>{title}</h3>
            <p style={{ fontSize: '0.95rem', color: '#4a5568', lineHeight: 1.6, fontWeight: 500 }}>{desc}</p>
        </div>
    );
}

function TrustBadge({ label, value }) {
    return (
        <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '2.4rem', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>{value}</p>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', marginTop: 8, fontWeight: 600 }}>{label}</p>
        </div>
    );
}

export default function LandingPage() {
    const { user } = useApp();

    return (
        <div className="section-white">
            {/* Hero */}
            <section className="page-bg" style={{ position: 'relative', overflow: 'hidden', paddingBottom: 100 }}>
                {/* Decorative blobs */}
                <div className="blob animate-blob" style={{ width: 400, height: 400, top: 0, right: -100, background: '#3385FF' }} />
                <div className="blob animate-blob" style={{ width: 300, height: 300, bottom: 0, left: -50, background: '#00B4D8', animationDelay: '3s' }} />

                <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 24px 0', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 60, alignItems: 'center', position: 'relative', zIndex: 10 }}>
                    {/* Left */}
                    <div className="animate-fade-in">
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 99, padding: '8px 20px', marginBottom: 28 }}>
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 12px #4ade80' }} />
                            <span style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 700 }}>Now with AI-powered scheduling</span>
                        </div>

                        <h1 style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.2rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, fontFamily: 'Poppins, sans-serif', color: '#ffffff' }}>
                            Smart Doctor <br />
                            <span style={{ color: '#00B4D8' }}>Consultation</span> Platform
                        </h1>
                        <p style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 40, maxWidth: 540, fontWeight: 500 }}>
                            Book expert consultations from 500+ verified specialists. Instant video calls, smart scheduling, and secure health records — all in one place.
                        </p>

                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                            <Link to={user ? '/browse' : '/login'} style={{ textDecoration: 'none' }}>
                                <button className="btn-white" style={{ padding: '16px 32px', fontSize: '1.05rem', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
                                    Book Appointment <ArrowRight size={20} />
                                </button>
                            </Link>
                            <Link to="/browse" style={{ textDecoration: 'none' }}>
                                <button className="btn-outline-white" style={{ padding: '16px 32px', fontSize: '1.05rem', borderRadius: 12 }}>
                                    Browse Doctors
                                </button>
                            </Link>
                        </div>

                        {/* Trust badges */}
                        <div style={{ display: 'flex', gap: 40, marginTop: 60, paddingTop: 40, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                            <TrustBadge value="500+" label="Verified Doctors" />
                            <TrustBadge value="50K+" label="Patients Served" />
                            <TrustBadge value="4.9★" label="Average Rating" />
                        </div>
                    </div>

                    {/* Right – illustration */}
                    <div className="animate-float" style={{ position: 'relative' }}>
                        <div className="card" style={{ padding: 12, borderRadius: 28, border: '4px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.95)', boxShadow: '0 24px 60px rgba(0, 50, 150, 0.4)' }}>
                            <HeroIllustration />
                        </div>
                        {/* Floating chips */}
                        <div className="animate-float card" style={{ position: 'absolute', top: -20, right: -20, borderRadius: 16, padding: '14px 20px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: 12, animationDelay: '1s' }}>
                            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Shield size={20} style={{ color: '#16A34A' }} />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: '#1a2340', fontWeight: 800 }}>HIPAA Compliant</p>
                                <p style={{ fontSize: '0.75rem', color: '#718096', fontWeight: 600 }}>100% Secure</p>
                            </div>
                        </div>
                        <div className="animate-float card" style={{ position: 'absolute', bottom: -24, left: -24, borderRadius: 16, padding: '14px 20px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: 12, animationDelay: '2.5s' }}>
                            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Zap size={20} style={{ color: '#D97706' }} />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: '#1a2340', fontWeight: 800 }}>Instant Booking</p>
                                <p style={{ fontSize: '0.75rem', color: '#718096', fontWeight: 600 }}>Avg. 2 min wait</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Wave divider */}
                <div style={{ position: 'absolute', bottom: -2, left: 0, width: '100%', overflow: 'hidden', lineHeight: 0 }}>
                    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: 60 }}>
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C50.62,19.26,108.62,50.7,163.7,65.65,216.79,80.08,270.84,70.93,321.39,56.44Z" fill="#F0F5FF"></path>
                    </svg>
                </div>
            </section>

            {/* Features */}
            <section style={{ maxWidth: 1280, margin: '0 auto', padding: '100px 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 60 }}>
                    <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', marginBottom: 16, color: '#1a2340' }}>
                        Everything you need for <span style={{ color: '#0066FF' }}>healthcare</span>
                    </h2>
                    <p style={{ fontSize: '1.1rem', color: '#4a5568', maxWidth: 600, margin: '0 auto', fontWeight: 500, lineHeight: 1.6 }}>
                        Designed for modern healthcare experiences with patients and doctors in mind.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 32 }}>
                    <FeatureCard icon={Calendar} title="Easy Scheduling" color="#0066FF"
                        desc="Book appointments in under 60 seconds. Real-time slot availability and instant confirmation." />
                    <FeatureCard icon={Bell} title="Instant Notifications" color="#D97706"
                        desc="Get real-time alerts for booking confirmations, reminders, and consultation updates." />
                    <FeatureCard icon={Video} title="Video Consultation" color="#6366f1"
                        desc="HD video calls with screen sharing, secure end-to-end encryption & digital prescriptions." />
                    <FeatureCard icon={Shield} title="HIPAA Compliant" color="#16A34A"
                        desc="Your medical data is encrypted and stored securely with the highest privacy standards." />
                </div>
            </section>

            {/* Specializations */}
            <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 120px' }}>
                <div className="card" style={{ padding: '60px 48px', border: '2px solid #EBF2FF' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', marginBottom: 12, textAlign: 'center', color: '#1a2340' }}>Browse by Specialization</h2>
                    <p style={{ fontSize: '1.05rem', color: '#718096', textAlign: 'center', marginBottom: 48, fontWeight: 500 }}>Find the right specialist for your specific health needs</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
                        {[
                            { label: '❤️ Cardiologist', color: '#DC2626', bg: '#FEE2E2' },
                            { label: '🧠 Neurologist', color: '#6366f1', bg: '#E0E7FF' },
                            { label: '🦷 Dentist', color: '#0066FF', bg: '#EBF2FF' },
                            { label: '🩺 General Physician', color: '#16A34A', bg: '#DCFCE7' },
                            { label: '🦴 Orthopedist', color: '#D97706', bg: '#FEF3C7' },
                            { label: '👶 Pediatrician', color: '#0EA5E9', bg: '#E0F2FE' },
                            { label: '🧴 Dermatologist', color: '#DB2777', bg: '#FCE7F3' },
                            { label: '🧘 Psychiatrist', color: '#7C3AED', bg: '#EDE9FE' },
                        ].map(s => (
                            <Link key={s.label} to="/browse" style={{ textDecoration: 'none' }}>
                                <div style={{ padding: '14px 28px', borderRadius: 99, background: s.bg, color: s.color, fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', border: `2px solid transparent` }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.boxShadow = `0 10px 20px ${s.color}33`; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}>
                                    {s.label}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 100px' }}>
                <div style={{ background: '#0066FF', borderRadius: 28, padding: '70px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0, 102, 255, 0.2)' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15), transparent 40%)' }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, color: 'white', marginBottom: 16, fontFamily: 'Poppins, sans-serif' }}>
                            Ready to transform your healthcare?
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 40, fontSize: '1.15rem', fontWeight: 500 }}>Join 50,000+ patients who trust MediConsult</p>
                        <Link to="/login" style={{ textDecoration: 'none' }}>
                            <button className="btn-white" style={{ padding: '18px 48px', fontSize: '1.1rem', borderRadius: 14 }}>
                                Get Started Free →
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 900px) {
          section > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
