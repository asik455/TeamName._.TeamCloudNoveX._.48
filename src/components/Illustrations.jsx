// Abstract Medical SVG Illustrations – no human figures
export function HeroIllustration() {
    return (
        <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
                <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
                <linearGradient id="grad2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
                <filter id="blur1">
                    <feGaussianBlur stdDeviation="3" />
                </filter>
            </defs>

            {/* Background blobs */}
            <ellipse cx="400" cy="80" rx="120" ry="100" fill="url(#grad1)" opacity="0.08" />
            <ellipse cx="80" cy="320" rx="100" ry="80" fill="url(#grad2)" opacity="0.1" />

            {/* Main dashboard screen */}
            <rect x="90" y="60" width="320" height="240" rx="20" fill="url(#bg1)" stroke="url(#grad1)" strokeWidth="1.5" />
            <rect x="90" y="60" width="320" height="40" rx="20" fill="url(#grad1)" opacity="0.3" />
            <circle cx="115" cy="80" r="6" fill="#f43f5e" opacity="0.8" />
            <circle cx="135" cy="80" r="6" fill="#fbbf24" opacity="0.8" />
            <circle cx="155" cy="80" r="6" fill="#4ade80" opacity="0.8" />
            <text x="200" y="85" fill="white" fontSize="11" fontFamily="Inter" opacity="0.7">MediConsult Dashboard</text>

            {/* ECG / Heart rate line */}
            <path d="M105 160 L140 160 L155 130 L168 195 L180 145 L193 175 L210 160 L390 160"
                stroke="url(#grad1)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

            {/* Stat cards inside */}
            <rect x="105" y="195" width="85" height="50" rx="10" fill="rgba(14,165,233,0.15)" stroke="rgba(14,165,233,0.3)" strokeWidth="1" />
            <text x="147" y="215" fill="#0ea5e9" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="Inter">24</text>
            <text x="147" y="230" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Inter">Appointments</text>

            <rect x="202" y="195" width="85" height="50" rx="10" fill="rgba(20,184,166,0.15)" stroke="rgba(20,184,166,0.3)" strokeWidth="1" />
            <text x="244" y="215" fill="#14b8a6" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="Inter">8</text>
            <text x="244" y="230" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Inter">Pending</text>

            <rect x="299" y="195" width="95" height="50" rx="10" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
            <text x="346" y="215" fill="#818cf8" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="Inter">142</text>
            <text x="346" y="230" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="Inter">Completed</text>

            {/* Floating card - calendar */}
            <rect x="10" y="150" width="70" height="80" rx="14" fill="rgba(10,25,50,0.85)" stroke="rgba(14,165,233,0.3)" strokeWidth="1.5" />
            <rect x="10" y="150" width="70" height="22" rx="14" fill="url(#grad1)" opacity="0.5" />
            <text x="45" y="165" fill="white" fontSize="8" textAnchor="middle" fontFamily="Inter" fontWeight="600">MARCH 2026</text>
            <text x="25" y="185" fill="#94a3b8" fontSize="7" fontFamily="Inter">Mo Tu We</text>
            <text x="25" y="197" fill="#94a3b8" fontSize="7" fontFamily="Inter">16  17  18</text>
            <circle cx="38" cy="195" r="7" fill="url(#grad1)" opacity="0.7" />
            <text x="38" y="198" fill="white" fontSize="7" textAnchor="middle" fontFamily="Inter">17</text>
            <text x="25" y="209" fill="#94a3b8" fontSize="7" fontFamily="Inter">23  24  25</text>

            {/* Floating notification */}
            <rect x="420" y="100" width="70" height="55" rx="14" fill="rgba(10,25,50,0.85)" stroke="rgba(20,184,166,0.3)" strokeWidth="1.5" />
            <circle cx="432" cy="117" r="7" fill="rgba(20,184,166,0.3)" />
            <text x="432" y="121" fill="#14b8a6" fontSize="9" textAnchor="middle">✓</text>
            <text x="448" y="117" fill="#f0f9ff" fontSize="7.5" fontFamily="Inter">Confirmed</text>
            <text x="448" y="129" fill="#94a3b8" fontSize="6.5" fontFamily="Inter">Dr. Sarah Chen</text>
            <text x="434" y="143" fill="#94a3b8" fontSize="7" fontFamily="Inter">10:00 AM · Today</text>

            {/* Medical cross */}
            <g transform="translate(420, 260)">
                <circle cx="30" cy="30" r="28" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.3)" strokeWidth="1.5" />
                <rect x="20" y="14" width="20" height="32" rx="4" fill="url(#grad2)" opacity="0.7" />
                <rect x="14" y="20" width="32" height="20" rx="4" fill="url(#grad2)" opacity="0.7" />
            </g>

            {/* Heart rate pulse dot */}
            <circle cx="210" cy="160" r="5" fill="#0ea5e9" />
            <circle cx="210" cy="160" r="10" fill="#0ea5e9" opacity="0.3" />
            <circle cx="210" cy="160" r="16" fill="#0ea5e9" opacity="0.1" />

            {/* Stethoscope abstract */}
            <path d="M30 60 Q30 90 50 100 Q70 110 70 140" stroke="url(#grad1)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="30" cy="58" r="8" fill="none" stroke="url(#grad1)" strokeWidth="2" />
            <circle cx="70" cy="145" r="10" fill="none" stroke="url(#grad1)" strokeWidth="2" />
            <circle cx="70" cy="145" r="5" fill="url(#grad1)" opacity="0.6" />

            {/* Wave pattern at bottom */}
            <path d="M0 370 Q62 340 125 370 Q187 400 250 370 Q312 340 375 370 Q437 400 500 370 L500 400 L0 400 Z"
                fill="url(#grad1)" opacity="0.06" />
        </svg>
    );
}

export function EmptyStateIllustration({ text = "No items found" }) {
    return (
        <div className="flex flex-col items-center justify-center py-16">
            <svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 180 }}>
                <defs>
                    <linearGradient id="eg1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0ea5e9" />
                        <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                </defs>
                <ellipse cx="100" cy="140" rx="70" ry="20" fill="url(#eg1)" opacity="0.08" />
                <rect x="40" y="30" width="120" height="100" rx="16" fill="rgba(14,165,233,0.08)" stroke="rgba(14,165,233,0.2)" strokeWidth="1.5" />
                <line x1="60" y1="60" x2="140" y2="60" stroke="rgba(14,165,233,0.2)" strokeWidth="2" strokeLinecap="round" />
                <line x1="60" y1="80" x2="120" y2="80" stroke="rgba(14,165,233,0.15)" strokeWidth="2" strokeLinecap="round" />
                <line x1="60" y1="100" x2="130" y2="100" stroke="rgba(14,165,233,0.12)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="100" cy="80" r="30" fill="rgba(10,25,50,0.8)" stroke="rgba(14,165,233,0.3)" strokeWidth="1.5" />
                <text x="100" y="87" fill="url(#eg1)" fontSize="22" textAnchor="middle">∅</text>
            </svg>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: 8 }}>{text}</p>
        </div>
    );
}

export function VideoCallIllustration() {
    return (
        <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <defs>
                <linearGradient id="vg1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
            </defs>
            <rect width="300" height="200" rx="16" fill="rgba(10,25,50,0.6)" />
            <rect x="10" y="10" width="280" height="160" rx="12" fill="rgba(14,165,233,0.05)" stroke="rgba(14,165,233,0.2)" strokeWidth="1" />
            {/* Screen areas */}
            <rect x="20" y="20" width="180" height="140" rx="10" fill="rgba(99,102,241,0.15)" />
            <circle cx="110" cy="90" r="30" fill="rgba(14,165,233,0.2)" />
            <circle cx="110" cy="73" r="16" fill="url(#vg1)" opacity="0.6" />
            <path d="M80 115 Q110 100 140 115" stroke="url(#vg1)" strokeWidth="2" fill="none" />
            {/* Mini PIP */}
            <rect x="210" y="105" width="80" height="60" rx="8" fill="rgba(20,184,166,0.15)" stroke="rgba(20,184,166,0.3)" strokeWidth="1" />
            <circle cx="250" cy="128" r="12" fill="rgba(20,184,166,0.4)" />
            {/* Controls */}
            <rect x="90" y="178" width="120" height="14" rx="7" fill="rgba(14,165,233,0.1)" />
            <circle cx="120" cy="185" r="7" fill="rgba(239,68,68,0.6)" />
            <circle cx="150" cy="185" r="7" fill="rgba(14,165,233,0.6)" />
            <circle cx="180" cy="185" r="7" fill="rgba(20,184,166,0.6)" />
        </svg>
    );
}

export function HealthDashboardSVG() {
    return (
        <svg viewBox="0 0 200 120" fill="none" className="w-full opacity-80">
            <defs>
                <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
            </defs>
            {/* Bar chart */}
            <rect x="20" y="80" width="12" height="30" rx="4" fill="url(#hg1)" opacity="0.5" />
            <rect x="40" y="60" width="12" height="50" rx="4" fill="url(#hg1)" opacity="0.7" />
            <rect x="60" y="45" width="12" height="65" rx="4" fill="url(#hg1)" opacity="0.9" />
            <rect x="80" y="70" width="12" height="40" rx="4" fill="url(#hg1)" opacity="0.6" />
            <rect x="100" y="50" width="12" height="60" rx="4" fill="url(#hg1)" opacity="0.8" />
            <rect x="120" y="35" width="12" height="75" rx="4" fill="url(#hg1)" />
            {/* Trend line */}
            <path d="M26 65 L46 50 L66 38 L86 55 L106 42 L126 28" stroke="#14b8a6" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="126" cy="28" r="4" fill="#14b8a6" />
        </svg>
    );
}
