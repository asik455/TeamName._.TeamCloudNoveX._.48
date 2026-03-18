import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { patientBookings as initialBookings, doctorRequests as initialRequests, notifications as initialNotifs } from '../data/data';

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState('patient');
    const [bookings, setBookings] = useState(initialBookings);
    const [requests, setRequests] = useState(initialRequests);
    const [notifications, setNotifications] = useState(initialNotifs);
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    // 1. Check for Cognito token on load
    useEffect(() => {
        const hash = window.location.hash;
        let accessToken = null;

        if (hash) {
            const params = new URLSearchParams(hash.substring(1));
            accessToken = params.get('access_token');
            if (accessToken) {
                localStorage.setItem('auth_token', accessToken);
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        } else {
            accessToken = localStorage.getItem('auth_token');
        }

        if (accessToken) {
            const domain = import.meta.env.VITE_COGNITO_DOMAIN;
            
            // Fetch user info from Cognito
            fetch(`${domain}/oauth2/userInfo`, {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            })
            .then(res => res.json())
            .then(data => {
                // Determine role: Prioritize the one just selected, otherwise check if we saved one previously, default to patient
                let currentRole = localStorage.getItem('pending_role') || localStorage.getItem('saved_role') || 'patient';
                
                setUser({ email: data.email, name: data.name || data.email, sub: data.sub });
                setRole(currentRole);
                localStorage.setItem('saved_role', currentRole); // Persist for reloads
                localStorage.removeItem('pending_role');

                // Register them in DynamoDB via API Gateway
                const apiUrl = import.meta.env.VITE_API_URL;
                if(apiUrl) {
                    fetch(`${apiUrl}/api/users`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            userId: data.sub,
                            email: data.email,
                            name: data.name || data.email,
                            role: currentRole
                        })
                    }).catch(console.error);
                }
            })
            .catch(err => {
                console.error("Error fetching user info", err);
                localStorage.removeItem('auth_token');
            });
        }
    }, []);

    // 2. Fetch Doctors (Example to show AWS connection)
    const fetchDoctors = useCallback(async () => {
        const apiUrl = import.meta.env.VITE_API_URL;
        if (!apiUrl) return [];
        try {
            const res = await fetch(`${apiUrl}/api/doctors`);
            if (res.ok) {
                const data = await res.json();
                console.log("Doctors from AWS:", data);
                return data;
            }
        } catch (error) {
            console.error("Failed to fetch from AWS:", error);
        }
        return [];
    }, []);

    const login = (email, password, selectedRole) => {
        setUser({ email, name: selectedRole === 'doctor' ? 'Dr. Sarah Chen' : 'Alex Johnson' });
        setRole(selectedRole);
    };

    const logout = () => { setUser(null); setRole('patient'); };

    // 3. Create Booking in AWS DynamoDB
    const addBooking = async (booking) => {
        const apiUrl = import.meta.env.VITE_API_URL;

        // Optimistic UI update (fallback if AWS fails)
        const optimisticBooking = { ...booking, id: `temp-${Date.now()}`, meetLink: `https://meet.jit.si/MediConsult-${Date.now()}` };
        setBookings(prev => [optimisticBooking, ...prev]);

        if (apiUrl) {
            try {
                // Send to API Gateway -> Lambda -> DynamoDB
                const response = await fetch(`${apiUrl}/api/bookings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        doctorId: booking.doctorName || "doc-1",
                        patientId: user ? user.name : "Guest Session",
                        date: booking.date,
                        time: booking.time,
                    })
                });

                if (response.ok) {
                    const savedBooking = await response.json();
                    console.log("Successfully saved booking to AWS:", savedBooking);
                    setNotifications(prev => [{
                        id: Date.now(),
                        text: `Your booking was securely saved to AWS DynamoDB!`,
                        time: 'just now',
                        type: 'success',
                        read: false,
                    }, ...prev]);
                    return;
                }
            } catch (err) {
                console.error("AWS Booking Error. Using local fallback.", err);
            }
        }

        // Local State Fallback (Local UI Update)
        setRequests(prev => [{
            id: `req${Date.now()}`,
            patientName: user ? user.name : "Alex Johnson",
            patientInitials: user ? user.name.substring(0, 2).toUpperCase() : "AJ",
            date: booking.date,
            time: booking.time,
            status: "pending",
            concern: "New appointment request",
        }, ...prev]);
    };

    const cancelBooking = (id) => {
        setBookings(prev => prev.filter(b => b.id !== id));
    };

    const updateRequest = (id, status) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
        const notif = {
            id: Date.now(),
            text: `Appointment ${status} successfully`,
            time: 'just now',
            type: status === 'approved' ? 'success' : 'error',
            read: false,
        };
        setNotifications(prev => [notif, ...prev]);
    };

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <AppContext.Provider value={{
            user, role, bookings, requests, notifications, unreadCount, isVideoOpen,
            login, logout, addBooking, cancelBooking, updateRequest, markAllRead, setIsVideoOpen, fetchDoctors
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => useContext(AppContext);
