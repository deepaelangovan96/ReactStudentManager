import { Menu } from 'lucide-react'

const formattedDate = new Intl.DateTimeFormat('en', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
}).format(new Date())

function Header({ onMenuClick }) {
  return (
    <header className="topbar">
      <button
        aria-label="Open navigation menu"
        className="icon-button mobile-menu-button"
        onClick={onMenuClick}
        type="button"
      >
        <Menu size={20} />
      </button>
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="breadcrumb-separator">/</span>
        <strong>Students</strong>
      </div>
      <div className="topbar-actions">
        <span className="topbar-date">{formattedDate}</span>
        <div className="header-divider" />
        <div aria-hidden="true" className="user-avatar header-avatar">AD</div>
      </div>
    </header>
  )
}

export default Header
