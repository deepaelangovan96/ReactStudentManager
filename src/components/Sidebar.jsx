import { BookOpen, GraduationCap, LayoutDashboard, Users } from 'lucide-react'

const navigation = [
  { label: 'Overview', href: '#overview', icon: LayoutDashboard },
  { label: 'Students', href: '#students', icon: Users },
  { label: 'Registration', href: '#registration', icon: BookOpen },
]

function Sidebar({ isOpen, onNavigate }) {
  return (
    <aside className={`sidebar${isOpen ? ' sidebar-open' : ''}`}>
      <a className="brand" href="#overview" onClick={onNavigate}>
        <span className="brand-mark">
          <GraduationCap size={22} strokeWidth={2.2} />
        </span>
        <span className="brand-name">Campus<span>Desk</span></span>
      </a>

      <div className="sidebar-label">WORKSPACE</div>
      <nav aria-label="Main navigation" className="sidebar-nav">
        {navigation.map(({ label, href, icon: Icon }, index) => (
          <a
            aria-current={index === 0 ? 'page' : undefined}
            className={`nav-link${index === 0 ? ' nav-link-active' : ''}`}
            href={href}
            key={label}
            onClick={onNavigate}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help-mark">
          <GraduationCap size={18} />
        </div>
        <p>One place for every student record.</p>
        <span>Simple, secure, organized.</span>
      </div>
      <div className="sidebar-user">
        <div className="user-avatar">AD</div>
        <div className="user-details">
          <strong>Administrator</strong>
          <span>Campus workspace</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
