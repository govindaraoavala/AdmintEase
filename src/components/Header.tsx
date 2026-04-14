import { Bell, Search } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-search">
          <Search size={16} className="header-search-icon" />
          <input
            type="text"
            placeholder="Search leads, campaigns..."
            className="header-search-input"
            id="global-search"
          />
        </div>
      </div>

      <div className="header-right">
        <button className="header-notif-btn" id="notifications-btn">
          <Bell size={18} />
          <span className="header-notif-dot" />
        </button>

        <div className="header-user">
          <div className="header-avatar">AD</div>
          <div className="header-user-info">
            <span className="header-user-name">Admin</span>
            <span className="header-user-role">School Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
