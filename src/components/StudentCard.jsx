import { Pencil, Trash2 } from 'lucide-react'

const avatarColors = ['lavender', 'mint', 'peach', 'sky', 'rose']

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function StudentCard({ student, index, onEdit, onDelete }) {
  return (
    <tr>
      <td>
        <div className="student-identity">
          <div className={`student-avatar avatar-${avatarColors[index % avatarColors.length]}`}>
            {initials(student.name)}
          </div>
          <div className="student-name">
            <strong>{student.name}</strong>
            <span>{student.email}</span>
          </div>
        </div>
      </td>
      <td><span className="roll-number">{student.rollNumber}</span></td>
      <td><span className="department-text">{student.department}</span></td>
      <td><span className="year-badge">{student.year}</span></td>
      <td>
        <div className="contact-details">
          <span>{student.phone}</span>
        </div>
      </td>
      <td>
        <div className="row-actions">
          <button
            aria-label={`Edit ${student.name}`}
            className="row-action"
            onClick={() => onEdit(student)}
            title="Edit student"
            type="button"
          >
            <Pencil size={15} />
          </button>
          <button
            aria-label={`Delete ${student.name}`}
            className="row-action row-action-delete"
            onClick={() => onDelete(student)}
            title="Delete student"
            type="button"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </tr>
  )
}

export default StudentCard
