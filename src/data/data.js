// Dummy data removed to use AWS DynamoDB instead
export const doctors = [];

export const specializations = [
    "Cardiologist", "Neurologist", "Dermatologist",
    "General Physician", "Dentist", "Orthopedist", "Pediatrician", "Psychiatrist"
];

export const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "12:00 PM", "02:00 PM",
    "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
    "04:30 PM", "05:00 PM",
];

export const patientBookings = [];
export const doctorRequests = [];
export const notifications = [];

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const weeks = [
    { day: "Mon", slots: ["09:00 AM", "10:00 AM", "02:00 PM"] },
    { day: "Tue", slots: ["09:30 AM", "11:00 AM", "03:00 PM"] },
    { day: "Wed", slots: ["10:00 AM", "02:30 PM"] },
    { day: "Thu", slots: ["09:00 AM", "09:30 AM", "04:00 PM"] },
    { day: "Fri", slots: ["11:00 AM", "01:00 PM", "03:30 PM"] },
    { day: "Sat", slots: ["10:00 AM"] },
    { day: "Sun", slots: [] },
];
