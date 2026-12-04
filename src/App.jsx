import { useEffect, useState } from 'react'
import { GraduationCap } from 'lucide-react'
import Dashboard from './components/Dashboard.jsx'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
import './App.css'

const STORAGE_KEY = 'campusdesk-students'

function readStudents() {
  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY)
    return {
      students: savedStudents ? JSON.parse(savedStudents) : [],
      error: '',
    }
  } catch (error) {
    console.error('Could not read saved student records:', error)
    return {
      students: [],
      error: 'Saved student data could not be read. New changes may replace it.',
    }
  }
}

function App() {
  const [initialData] = useState(readStudents)
  const [students, setStudents] = useState(initialData.students)
  const [search, setSearch] = useState('')
  const [editingStudent, setEditingStudent] = useState(null)
  const [notice, setNotice] = useState(null)
  const [storageError, setStorageError] = useState(initialData.error)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleStorageStatus(event) {
      setStorageError(event.detail)
    }

    window.addEventListener('student-storage-status', handleStorageStatus)
    return () => window.removeEventListener('student-storage-status', handleStorageStatus)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
      window.dispatchEvent(
        new CustomEvent('student-storage-status', { detail: initialData.error }),
      )
    } catch (error) {
      console.error('Could not save student records:', error)
      window.dispatchEvent(
        new CustomEvent('student-storage-status', {
          detail: 'Student records could not be saved in this browser.',
        }),
      )
    }
  }, [students, initialData.error])

  useEffect(() => {
    if (!notice) return undefined
    const timeoutId = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timeoutId)
  }, [notice])

  function saveStudent(studentDetails) {
    const isEditing = Boolean(editingStudent)
    if (isEditing) {
      setStudents((currentStudents) =>
        currentStudents.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...studentDetails }
            : student,
        ),
      )
      setNotice({ type: 'success', text: 'Student details updated successfully.' })
      setEditingStudent(null)
      return
    }

    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
    setStudents((currentStudents) => [
      { ...studentDetails, id, createdAt: new Date().toISOString() },
      ...currentStudents,
    ])
    setNotice({ type: 'success', text: 'Student registered successfully.' })
  }

  function deleteStudent(student) {
    const confirmed = window.confirm(
      `Delete ${student.name}'s record? This action cannot be undone.`,
    )
    if (!confirmed) return

    setStudents((currentStudents) =>
      currentStudents.filter((currentStudent) => currentStudent.id !== student.id),
    )
    if (editingStudent?.id === student.id) setEditingStudent(null)
    setNotice({ type: 'success', text: `${student.name}'s record was deleted.` })
  }

  const normalizedSearch = search.trim().toLocaleLowerCase()
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.rollNumber}`
      .toLocaleLowerCase()
      .includes(normalizedSearch),
  )

  return (
    <div className="app-shell">
      <Sidebar isOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
      {menuOpen && (
        <button
          aria-label="Close navigation menu"
          className="sidebar-backdrop"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <main className="main-content">
        <Header onMenuClick={() => setMenuOpen((isOpen) => !isOpen)} />
        <div className="page-content">
          <section className="welcome-row" id="overview">
            <div className="welcome-copy">
              <span className="eyebrow">STUDENT SERVICES</span>
              <h1>Student overview</h1>
              <p>Keep your student records organized, all in one place.</p>
            </div>
            <a className="button button-primary quick-action" href="#registration">
              <GraduationCap size={18} />
              Register a student
            </a>
          </section>

          <Dashboard students={students} />

          {notice && (
            <div className={`notice notice-${notice.type}`} role="status">
              <span>{notice.text}</span>
              <button
                aria-label="Dismiss message"
                className="notice-dismiss"
                onClick={() => setNotice(null)}
                type="button"
              >
                ×
              </button>
            </div>
          )}
          {storageError && (
            <div className="notice notice-error" role="alert">
              {storageError}
            </div>
          )}

          <section className="workspace-grid" id="registration">
            <div className="panel form-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">STUDENT DETAILS</span>
                  <h2>{editingStudent ? 'Edit student' : 'Register a student'}</h2>
                </div>
                {editingStudent && (
                  <button
                    className="text-button"
                    onClick={() => setEditingStudent(null)}
                    type="button"
                  >
                    Cancel edit
                  </button>
                )}
              </div>
              <StudentForm
                editingStudent={editingStudent}
                key={editingStudent?.id ?? 'new-student'}
                onCancel={() => setEditingStudent(null)}
                onSubmit={saveStudent}
                students={students}
              />
            </div>

            <StudentList
              onDelete={deleteStudent}
              onEdit={(student) => {
                setEditingStudent(student)
                setNotice(null)
                document.getElementById('registration')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }}
              onSearch={setSearch}
              search={search}
              students={filteredStudents}
              totalCount={students.length}
            />
          </section>
          <footer className="page-footer">
            <span>CampusDesk Student Management</span>
            <span>Student records are saved on this device.</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
