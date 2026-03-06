// Clinic constants
export const CLINIC_INFO = {
    name: 'Varam Homeopathy Clinic',
    doctor: 'Dr. M. Gomathi BHMS',
    tagline: 'Healing Naturally, Living Fully',
    phone: '089031 82623',
    email: 'dr.mgomathi@gmail.com',
    address: 'Shree Kumaran Complex, Dr Ambedkar Salai, Ganganagar Extension, S.Kolathur, Kovilambakkam, Chennai, Tamil Nadu 600117',
    googleMapsUrl: 'https://maps.app.goo.gl/yAEtoSQHA9zf1ScY8',
    rating: 5.0,
    reviewCount: 32,
};

// Operating hours
export const OPERATING_HOURS = {
    monday: [{ start: '10:00', end: '12:30' }, { start: '17:00', end: '21:00' }],
    tuesday: [{ start: '10:00', end: '12:30' }, { start: '17:00', end: '21:00' }],
    wednesday: [{ start: '10:00', end: '12:30' }, { start: '17:00', end: '21:00' }],
    thursday: [{ start: '10:00', end: '12:30' }, { start: '17:00', end: '21:00' }],
    friday: [{ start: '10:00', end: '12:30' }, { start: '17:00', end: '21:00' }],
    saturday: [{ start: '10:00', end: '12:30' }, { start: '17:00', end: '21:00' }],
    sunday: [{ start: '10:00', end: '19:00' }],
};

export const SLOT_DURATION_MINUTES = 30;

export const CONSULTATION_TYPES = {
    clinic: { label: 'In-Clinic Visit', icon: '🏥', description: 'Visit the clinic for a face-to-face consultation' },
    video: { label: 'Video Consultation', icon: '📹', description: 'Connect via video call from the comfort of your home' },
};

export const APPOINTMENT_STATUSES = {
    booked: { label: 'Booked', color: 'info' },
    confirmed: { label: 'Confirmed', color: 'primary' },
    completed: { label: 'Completed', color: 'success' },
    cancelled: { label: 'Cancelled', color: 'error' },
    no_show: { label: 'No Show', color: 'warning' },
};

// Generate time slots from operating hours
export function generateTimeSlots(dayOfWeek) {
    const day = dayOfWeek.toLowerCase();
    const sessions = OPERATING_HOURS[day] || [];
    const slots = [];

    sessions.forEach(session => {
        const [startH, startM] = session.start.split(':').map(Number);
        const [endH, endM] = session.end.split(':').map(Number);
        let currentMinutes = startH * 60 + startM;
        const endMinutes = endH * 60 + endM;

        while (currentMinutes + SLOT_DURATION_MINUTES <= endMinutes) {
            const h = Math.floor(currentMinutes / 60);
            const m = currentMinutes % 60;
            const nextM = currentMinutes + SLOT_DURATION_MINUTES;
            const nh = Math.floor(nextM / 60);
            const nm = nextM % 60;

            slots.push({
                start: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
                end: `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`,
                label: `${formatTime(h, m)} - ${formatTime(nh, nm)}`,
                session: session.start === '10:00' ? 'Morning' : (session.start === '17:00' ? 'Evening' : 'All Day'),
            });
            currentMinutes += SLOT_DURATION_MINUTES;
        }
    });

    return slots;
}

function formatTime(h, m) {
    const period = h >= 12 ? 'PM' : 'AM';
    const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

// Day names
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAY_NAMES_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
