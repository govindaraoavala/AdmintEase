import { useState } from 'react';
import { MapPin, CheckCircle } from 'lucide-react';
import './AppointmentBooking.css';

const today = new Date();
const getDates = () => Array.from({ length: 14 }, (_, i) => {
  const d = new Date(today);
  d.setDate(today.getDate() + i);
  return d;
});

const TIME_SLOTS = [
  { id: '9am',  label: '9:00 AM',  booked: false },
  { id: '10am', label: '10:00 AM', booked: true  },
  { id: '11am', label: '11:00 AM', booked: false },
  { id: '2pm',  label: '2:00 PM',  booked: false },
  { id: '3pm',  label: '3:00 PM',  booked: true  },
  { id: '4pm',  label: '4:00 PM',  booked: false },
];

const UNAVAILABLE_DAYS = [0, 6]; // Sun, Sat

const CHECKLIST = [
  'Original documents (Aadhaar, Birth Cert.)',
  'Passport size photos (×2)',
  'Previous class report card',
];

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function AppointmentBooking() {
  const dates = getDates();
  const [selDate, setSelDate] = useState<Date | null>(null);
  const [selSlot, setSelSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const isUnavailable = (d: Date) => UNAVAILABLE_DAYS.includes(d.getDay());

  if (confirmed) {
    return (
      <div className="booking-outer">
        <div className="booking-phone">
          <div className="booking-confirmed fade-in">
            <div className="confirmed-icon">✅</div>
            <h2 className="confirmed-title">Appointment Confirmed!</h2>
            <p className="confirmed-msg">
              {selDate && `${selDate.getDate()} ${MONTHS[selDate.getMonth()]}, ${selDate.getFullYear()}`}
              {selSlot && ` at ${TIME_SLOTS.find(t => t.id === selSlot)?.label}`}
            </p>
            <div className="confirmed-wa-note">
              <span>💬</span> Confirmation sent to your WhatsApp
            </div>
            <button className="btn btn-outline" onClick={() => { setConfirmed(false); setSelSlot(null); setSelDate(null); }} id="book-another-btn">
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-outer">
      <div className="booking-phone">
        {/* Header */}
        <div className="booking-header">
          <h1 className="booking-title">Book Your School Visit</h1>
          <p className="booking-school">Sri Vidya School, Koramangala</p>
        </div>

        {/* Calendar */}
        <div className="calendar-section">
          <h2 className="section-label">Select a Date</h2>
          <div className="date-scroll">
            {dates.map((d, i) => {
              const unavail = isUnavailable(d);
              const isSelected = selDate?.toDateString() === d.toDateString();
              return (
                <button
                  key={i}
                  className={`date-cell ${isSelected ? 'selected' : ''} ${unavail ? 'unavailable' : ''}`}
                  onClick={() => !unavail && setSelDate(d)}
                  disabled={unavail}
                  id={`date-${i}`}
                >
                  <span className="date-day">{DAYS_SHORT[d.getDay()]}</span>
                  <span className="date-num">{d.getDate()}</span>
                  {unavail && <span className="date-unavail-dot" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div className="slots-section">
          <h2 className="section-label">Available Time Slots</h2>
          <div className="slots-grid">
            {TIME_SLOTS.map(slot => (
              <button
                key={slot.id}
                className={`slot-btn ${slot.booked ? 'booked' : ''} ${selSlot === slot.id ? 'selected' : ''}`}
                disabled={slot.booked}
                onClick={() => !slot.booked && setSelSlot(slot.id)}
                id={`slot-${slot.id}`}
              >
                {slot.label}
                {slot.booked && <span className="slot-booked-label">Booked</span>}
              </button>
            ))}
          </div>
        </div>

        {/* School Info */}
        <div className="school-info-card">
          <div className="school-info-row">
            <MapPin size={15} className="school-info-icon" />
            <span>12, 5th Cross, Koramangala 4th Block, Bengaluru – 560034</span>
          </div>
          <div className="checklist-section">
            <div className="checklist-title">What to bring:</div>
            {CHECKLIST.map(item => (
              <div key={item} className="checklist-item">
                <CheckCircle size={13} className="checklist-check" /> {item}
              </div>
            ))}
          </div>
        </div>

        {/* Confirm button */}
        <div className="booking-footer">
          <button
            className="btn btn-primary confirm-btn"
            id="confirm-appointment-btn"
            disabled={!selDate || !selSlot}
            onClick={() => selDate && selSlot && setConfirmed(true)}
          >
            Confirm Appointment
          </button>
          <div className="wa-confirm-note">
            <span>💬</span> You will receive confirmation on WhatsApp
          </div>
        </div>
      </div>
    </div>
  );
}
