import { useState } from 'react'
import { UserRoundPlus } from 'lucide-react'

const MAX_DATE = new Date().toISOString().slice(0, 10)
const emptyForm = {
  name: '',
  rollNumber: '',
  email: '',
  phone: '',
  department: '',
  year: '',
  gender: '',
  dateOfBirth: '',
  address: '',
}

function StudentForm({ editingStudent, students, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(() =>
    editingStudent ? { ...emptyForm, ...editingStudent } : emptyForm,
  )
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  function validate() {
    const nextErrors = {}
    Object.entries(formData).forEach(([field, value]) => {
      if (!String(value).trim()) nextErrors[field] = 'This field is required.'
    })

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (formData.phone) {
      const digits = formData.phone.replace(/\D/g, '')
      if (!/^\+?[0-9\s().-]+$/.test(formData.phone) || digits.length < 7 || digits.length > 15) {
        nextErrors.phone = 'Enter a valid phone number (7–15 digits).'
      }
    }

    const duplicateRollNumber = students.some(
      (student) =>
        student.id !== editingStudent?.id &&
        student.rollNumber.trim().toLocaleLowerCase() ===
          formData.rollNumber.trim().toLocaleLowerCase(),
    )
    if (formData.rollNumber.trim() && duplicateRollNumber) {
      nextErrors.rollNumber = 'This roll number is already registered.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return
    onSubmit({
      ...formData,
      name: formData.name.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
    })
    setFormData(emptyForm)
    setErrors({})
  }

  const fields = [
    { name: 'name', label: 'Student name', placeholder: 'e.g. Maya Chen', type: 'text', wide: true },
    { name: 'rollNumber', label: 'Roll number', placeholder: 'e.g. CS-2024-018', type: 'text' },
    { name: 'email', label: 'Email address', placeholder: 'student@example.com', type: 'email' },
    { name: 'phone', label: 'Phone number', placeholder: '+1 (555) 000-0000', type: 'tel' },
  ]

  return (
    <form className="student-form" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        {fields.map(({ name, label, placeholder, type, wide }) => (
          <div className={`form-field${wide ? ' field-wide' : ''}`} key={name}>
            <label htmlFor={name}>{label}<span className="required-mark"> *</span></label>
            <input
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              aria-invalid={Boolean(errors[name])}
              autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'}
              id={name}
              name={name}
              onChange={updateField}
              placeholder={placeholder}
              type={type}
              value={formData[name]}
            />
            {errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>}
          </div>
        ))}

        <div className="form-field">
          <label htmlFor="department">Department<span className="required-mark"> *</span></label>
          <select
            aria-describedby={errors.department ? 'department-error' : undefined}
            aria-invalid={Boolean(errors.department)}
            id="department"
            name="department"
            onChange={updateField}
            value={formData.department}
          >
            <option value="">Select department</option>
            <option>Computer Science</option>
            <option>Business Administration</option>
            <option>Engineering</option>
            <option>Arts &amp; Humanities</option>
            <option>Health Sciences</option>
            <option>Natural Sciences</option>
            <option>Other</option>
          </select>
          {errors.department && <span className="field-error" id="department-error">{errors.department}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="year">Year of study<span className="required-mark"> *</span></label>
          <select
            aria-describedby={errors.year ? 'year-error' : undefined}
            aria-invalid={Boolean(errors.year)}
            id="year"
            name="year"
            onChange={updateField}
            value={formData.year}
          >
            <option value="">Select year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
            <option>5th Year</option>
            <option>Postgraduate</option>
          </select>
          {errors.year && <span className="field-error" id="year-error">{errors.year}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="gender">Gender<span className="required-mark"> *</span></label>
          <select
            aria-describedby={errors.gender ? 'gender-error' : undefined}
            aria-invalid={Boolean(errors.gender)}
            id="gender"
            name="gender"
            onChange={updateField}
            value={formData.gender}
          >
            <option value="">Select gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
            <option>Self-describe</option>
          </select>
          {errors.gender && <span className="field-error" id="gender-error">{errors.gender}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="dateOfBirth">Date of birth<span className="required-mark"> *</span></label>
          <input
            aria-describedby={errors.dateOfBirth ? 'dateOfBirth-error' : undefined}
            aria-invalid={Boolean(errors.dateOfBirth)}
            id="dateOfBirth"
            max={MAX_DATE}
            name="dateOfBirth"
            onChange={updateField}
            type="date"
            value={formData.dateOfBirth}
          />
          {errors.dateOfBirth && <span className="field-error" id="dateOfBirth-error">{errors.dateOfBirth}</span>}
        </div>

        <div className="form-field field-wide">
          <label htmlFor="address">Address<span className="required-mark"> *</span></label>
          <textarea
            aria-describedby={errors.address ? 'address-error' : undefined}
            aria-invalid={Boolean(errors.address)}
            id="address"
            name="address"
            onChange={updateField}
            placeholder="Street address, city, and postal code"
            rows="2"
            value={formData.address}
          />
          {errors.address && <span className="field-error" id="address-error">{errors.address}</span>}
        </div>
      </div>

      <div className="form-actions">
        {editingStudent && (
          <button className="button button-secondary" onClick={onCancel} type="button">
            Cancel
          </button>
        )}
        <button className="button button-primary submit-button" type="submit">
          {!editingStudent && <UserRoundPlus size={17} />}
          {editingStudent ? 'Save changes' : 'Register student'}
        </button>
      </div>
    </form>
  )
}

export default StudentForm
