import { useState } from 'react';
import { weeks, timeSlots } from '../data/data';
import Sidebar from '../components/Sidebar';
import { Plus, Trash2, Save, CalendarDays } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AvailabilityPage() {
    const [schedule, setSchedule] = useState(weeks.map(w => ({ ...w, slots: [...w.slots] })));
    const [selectedDay, setSelectedDay] = useState(null);

    const toggleSlot = (dayIdx, slot) => {
        setSchedule(prev => prev.map((d, i) => {
            if (i !== dayIdx) return d;
            const has = d.slots.includes(slot);
            return { ...d, slots: has ? d.slots.filter(s => s !== slot) : [...d.slots, slot].sort() };
        }));
    };

    const removeSlot = (dayIdx, slot) => {
        setSchedule(prev => prev.map((d, i) => i === dayIdx ? { ...d, slots: d.slots.filter(s => s !== slot) } : d));
        toast.success('Slot removed', { icon: '🗑️' });
    };

    const dayColors = ['#0066FF', '#14b8a6', '#6366f1', '#f59e0b', '#8b5cf6', '#10b981', '#64748b'];

    return (
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)', background: '#F0F5FF' }}>
            <Sidebar />
            <main style={{ flex: 1, padding: '36px 32px 60px', overflow: 'auto' }}>

                {/* Header */}
                <div style={{ marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ width: 56, height: 56, borderRadius: 16, background: '#EBF2FF', color: '#0066FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <CalendarDays size={28} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', fontWeight: 900, fontFamily: 'Poppins, sans-serif', color: '#1a2340', marginBottom: 4 }}>
                                Manage <span style={{ color: '#0066FF' }}>Availability</span>
                            </h1>
                            <p style={{ color: '#4a5568', fontSize: '0.95rem', fontWeight: 500 }}>Set your weekly schedule and available time slots</p>
                        </div>
                    </div>
                    <button className="btn-primary" onClick={() => toast.success('Schedule saved successfully!')} style={{ padding: '14px 32px', fontSize: '1rem', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Save size={18} /> Save Schedule
                    </button>
                </div>

                {/* Weekly grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
                    {schedule.map((day, dayIdx) => {
                        const color = dayColors[dayIdx];
                        const isSelected = selectedDay === dayIdx;
                        return (
                            <div key={day.day} className="card card-hover" style={{ borderRadius: 20, padding: 24, borderTop: `4px solid ${color}`, transition: 'all 0.3s', boxShadow: isSelected ? '0 12px 32px rgba(0,0,0,0.08)' : 'var(--shadow)' }}>
                                {/* Day header */}
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1rem', color }}>
                                            {day.day.substring(0, 3)}
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 800, fontSize: '1.05rem', color: '#1a2340' }}>{day.day}</p>
                                            <p style={{ fontSize: '0.8rem', color: '#718096', fontWeight: 600 }}>{day.slots.length} available slots</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setSelectedDay(isSelected ? null : dayIdx)}
                                        style={{ background: isSelected ? color : '#F0F5FF', border: 'none', borderRadius: 12, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: isSelected ? 'white' : color, transition: 'all 0.2s' }}>
                                        <Plus size={18} />
                                    </button>
                                </div>

                                {/* Slots */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {day.slots.length === 0
                                        ? <p style={{ fontSize: '0.85rem', color: '#718096', fontWeight: 500, padding: '8px 0', width: '100%' }}>No slots added. Click + to add some.</p>
                                        : day.slots.map(slot => (
                                            <div key={slot} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 99, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                                                <span style={{ fontSize: '0.85rem', color: '#1a2340', fontWeight: 700 }}>{slot}</span>
                                                <button onClick={() => removeSlot(dayIdx, slot)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 2, display: 'flex', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#DC2626'} onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}>
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))
                                    }
                                </div>

                                {/* Add from presets */}
                                {isSelected && (
                                    <div className="animate-fade-in" style={{ marginTop: 24, padding: 16, background: '#F8FAFC', borderRadius: 14, border: '1px dashed #CBD5E1' }}>
                                        <p style={{ fontSize: '0.8rem', color: '#4a5568', fontWeight: 700, marginBottom: 12 }}>Quick Add Slots</p>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                            {timeSlots.map(slot => {
                                                const hasSlot = day.slots.includes(slot);
                                                return (
                                                    <button key={slot} onClick={() => toggleSlot(dayIdx, slot)}
                                                        style={{ padding: '6px 12px', borderRadius: 8, background: hasSlot ? color : 'white', border: `1px solid ${hasSlot ? color : '#E2E8F0'}`, color: hasSlot ? 'white' : '#4a5568', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
                                                        {hasSlot ? '✓' : '+'}{slot}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
