import { Search, UsersRound } from 'lucide-react'
import StudentCard from './StudentCard.jsx'

function StudentList({ students, totalCount, search, onSearch, onEdit, onDelete }) {
  return (
    <section className="panel student-panel" id="students">
      <div className="panel-heading student-panel-heading">
        <div>
          <span className="eyebrow">DIRECTORY</span>
          <h2>Student records <span className="count-badge">{totalCount}</span></h2>
        </div>
        <div className="search-field">
          <Search aria-hidden="true" size={17} />
          <input
            aria-label="Search by student name or roll number"
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search students..."
            type="search"
            value={search}
          />
        </div>
      </div>

      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Roll number</th>
              <th scope="col">Department</th>
              <th scope="col">Year</th>
              <th scope="col">Phone</th>
              <th aria-label="Actions" scope="col" />
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <StudentCard
                index={index}
                key={student.id}
                onDelete={onDelete}
                onEdit={onEdit}
                student={student}
              />
            ))}
          </tbody>
        </table>
        {students.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon"><UsersRound size={23} /></div>
            <strong>{search ? 'No matching students' : 'No students registered yet'}</strong>
            <p>
              {search
                ? 'Try another name or roll number.'
                : 'Register a student using the form to get started.'}
            </p>
          </div>
        )}
      </div>
      <div className="table-footer">
        <span>
          Showing <strong>{students.length}</strong> of <strong>{totalCount}</strong> students
        </span>
        <span className="local-storage-note"><span className="status-dot" /> Saved locally</span>
      </div>
    </section>
  )
}

export default StudentList
