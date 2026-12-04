import { BookOpenCheck, GraduationCap, Layers3, Users } from 'lucide-react'

function Dashboard({ students }) {
  const departmentCount = new Set(
    students.map((student) => student.department).filter(Boolean),
  ).size
  const currentYearCount = students.filter((student) => student.year === '1st Year').length

  const stats = [
    {
      label: 'Total students',
      value: students.length,
      note: 'Registered records',
      icon: Users,
      tone: 'violet',
    },
    {
      label: 'Departments',
      value: departmentCount,
      note: 'Represented in records',
      icon: Layers3,
      tone: 'blue',
    },
    {
      label: 'First year',
      value: currentYearCount,
      note: 'Starting their journey',
      icon: GraduationCap,
      tone: 'orange',
    },
    {
      label: 'Records managed',
      value: students.length,
      note: 'Saved on this device',
      icon: BookOpenCheck,
      tone: 'green',
    },
  ]

  return (
    <section aria-label="Student statistics" className="stats-grid">
      {stats.map(({ label, value, note, icon: Icon, tone }) => (
        <article className="stat-card" key={label}>
          <div className={`stat-icon stat-icon-${tone}`}>
            <Icon size={19} strokeWidth={1.9} />
          </div>
          <div className="stat-copy">
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{value}</strong>
            <span className="stat-note">{note}</span>
          </div>
        </article>
      ))}
    </section>
  )
}

export default Dashboard
