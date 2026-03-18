import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { specializations } from '../data/data';
import { DoctorCard, SkeletonCard } from '../components/Cards';
import { Search, Filter } from 'lucide-react';
import { EmptyStateIllustration } from '../components/Illustrations';
import { useApp } from '../context/AppContext';

export default function BrowsePage() {
    const { fetchDoctors } = useApp();
    const [doctors, setDoctors] = useState([]);
    const [query, setQuery] = useState('');
    const [activeSpec, setActiveSpec] = useState('All');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadDoctors = async () => {
            const fetchedDocs = await fetchDoctors();
            setDoctors(fetchedDocs);
            setLoading(false);
        };
        loadDoctors();
    }, [fetchDoctors]);

    const filtered = doctors.filter(d => {
        const docName = d.name || d.email || "";
        const docSpec = d.specialization || "";
        const matchQ = docName.toLowerCase().includes(query.toLowerCase()) || docSpec.toLowerCase().includes(query.toLowerCase());
        const matchS = activeSpec === 'All' || docSpec === activeSpec;
        return matchQ && matchS;
    });

    return (
        <div className="section-white" style={{ minHeight: 'calc(100vh - 70px)', padding: '40px 24px 80px' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 40 }}>
                    <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: '#1a2340', marginBottom: 12 }}>
                        Find your <span style={{ color: '#0066FF' }}>Specialist</span>
                    </h1>
                    <p style={{ fontSize: '1.05rem', color: '#4a5568', fontWeight: 500 }}>Book appointments with the best verified doctors</p>
                </div>

                {/* Search & Filter Bar */}
                <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 16, borderRadius: 18, marginBottom: 32, alignItems: 'center' }}>
                    <div style={{ flex: '1 1 300px', position: 'relative' }}>
                        <Search size={20} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#718096' }} />
                        <input
                            type="text"
                            placeholder="Search doctors, specialties, clinics..."
                            value={query}
                            onChange={e => { setQuery(e.target.value); setLoading(true); }}
                            className="input-field"
                            style={{ paddingLeft: 48, fontSize: '1rem', border: 'none', background: '#F0F5FF' }}
                        />
                    </div>
                    <div style={{ width: 1, height: 32, background: '#E2E8F0', display: 'block' }} className="hide-mobile" />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
                        <Filter size={18} style={{ color: '#4a5568', flexShrink: 0 }} />
                        {['All', ...specializations].map(s => (
                            <button key={s}
                                onClick={() => { setActiveSpec(s); setLoading(true); }}
                                style={{
                                    padding: '8px 20px', borderRadius: 99, border: 'none', cursor: 'pointer',
                                    fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', transition: 'all 0.2s',
                                    background: activeSpec === s ? '#0066FF' : '#F0F5FF',
                                    color: activeSpec === s ? 'white' : '#4a5568',
                                }}>
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
                        {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
                    </div>
                ) : filtered.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24, animation: 'fadeIn 0.4s ease' }}>
                        {filtered.map(doc => (
                            <DoctorCard key={doc.id} doctor={doc} onBook={(d) => navigate(`/book/${d.id}`)} />
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '80px 20px', animation: 'fadeIn 0.4s ease' }}>
                        <div style={{ width: 280, margin: '0 auto 24px', opacity: 0.8 }}>
                            <EmptyStateIllustration />
                        </div>
                        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1a2340', marginBottom: 8 }}>No specialists found</h3>
                        <p style={{ color: '#718096', fontSize: '0.95rem', fontWeight: 500 }}>Try adjusting your search or filters to find what you're looking for.</p>
                        <button className="btn-primary" onClick={() => { setQuery(''); setActiveSpec('All'); }} style={{ marginTop: 24, padding: '12px 32px' }}>
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
