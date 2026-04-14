import './WhatsAppPreview.css';

const messages = [
  {
    id: 1,
    side: 'school',
    text: 'Namaskara! 🙏 Sri Vidya School admissions are open for 2025-26. Is your child looking for quality education? Reply YES to know more 🎓',
    time: '10:25 AM',
  },
  {
    id: 2,
    side: 'parent',
    text: 'Yes, interested. What is the fee?',
    time: '10:26 AM',
  },
  {
    id: 3,
    side: 'school',
    text: 'Great! Our fee structure:\n\nLKG–UKG: ₹45,000/year\nClass 1–5: ₹52,000/year\nClass 6–10: ₹58,000/year\n\nIncludes transport 🚌\n\nWant to know about facilities?',
    time: '10:26 AM',
  },
  {
    id: 4,
    side: 'parent',
    text: 'Yes please',
    time: '10:27 AM',
  },
  {
    id: 5,
    side: 'school',
    text: 'We have:\n✅ AC Classrooms\n✅ Computer Lab\n✅ Sports Ground\n✅ CCTV Security\n\nShall I send you the admission form? 📝',
    time: '10:27 AM',
  },
  {
    id: 6,
    side: 'parent',
    text: 'Yes send it',
    time: '10:28 AM',
  },
  {
    id: 7,
    side: 'school',
    text: 'Here is your admission form:\n👉 admitease.in/form/SV2025\n\nTakes only 5 minutes to fill!\nNeed help? Just ask 😊',
    time: '10:28 AM',
  },
];

const quickReplies = ['Book School Visit', 'Call School', 'More Info'];

export default function WhatsAppPreview() {
  return (
    <div className="wa-outer">
      <div className="wa-device-frame">
        {/* Status bar */}
        <div className="wa-status-bar">
          <span>10:28</span>
          <div className="wa-status-icons">
            <span>📶</span><span>🔋</span>
          </div>
        </div>

        {/* Header */}
        <div className="wa-app-header">
          <button className="wa-back" id="wa-back-btn">←</button>
          <div className="wa-contact-avatar">SV</div>
          <div className="wa-contact-details">
            <div className="wa-contact-name">Sri Vidya School</div>
            <div className="wa-contact-status">🟢 Online · AI Admission Bot</div>
          </div>
          <div className="wa-header-icons">
            <span>📹</span>
            <span>📞</span>
            <span>⋮</span>
          </div>
        </div>

        {/* Chat Area */}
        <div className="wa-messages-area">
          <div className="wa-date-pill">Today</div>

          {/* Bot greeting */}
          <div className="wa-info-bubble">
            🔒 Messages are end-to-end encrypted
          </div>

          {messages.map(msg => (
            <div key={msg.id} className={`wa-msg-row ${msg.side}`}>
              {msg.side === 'school' && (
                <div className="wa-msg-avatar">SV</div>
              )}
              <div className={`wa-msg-bubble ${msg.side}`}>
                <div className="wa-msg-text">
                  {msg.text.split('\n').map((line, i) => (
                    <span key={i}>{line}{i < msg.text.split('\n').length - 1 && <br />}</span>
                  ))}
                </div>
                <div className="wa-msg-meta">
                  <span className="wa-msg-time">{msg.time}</span>
                  {msg.side === 'school' && <span className="wa-ticks">✓✓</span>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Replies */}
        <div className="wa-quick-replies">
          {quickReplies.map(r => (
            <button key={r} className="wa-quick-btn" id={`quick-${r.toLowerCase().replace(/\s+/g, '-')}`}>
              {r}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="wa-input-bar">
          <div className="wa-input-left">😊</div>
          <div className="wa-input-field">Type a message</div>
          <div className="wa-input-right">
            <span>📎</span>
            <span className="wa-send-btn">🎤</span>
          </div>
        </div>
      </div>
    </div>
  );
}
