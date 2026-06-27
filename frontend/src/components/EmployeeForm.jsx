import { useState } from 'react';

const initialValues = {
  fullName: '', email: '', phone: '', department: '', designation: '', salary: '',
  joiningDate: '', address: '', profileImage: '',
};

export default function EmployeeForm({ initialData, onSubmit, submitLabel }) {
  const [values, setValues] = useState({ ...initialValues, ...initialData });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const next = {};
    ['fullName', 'email', 'phone', 'department', 'designation', 'salary', 'joiningDate', 'address'].forEach((field) => {
      if (values[field] === '') next[field] = 'This field is required.';
    });
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email address.';
    if (values.phone && !/^[0-9+()\-\s]{7,15}$/.test(values.phone)) next.phone = 'Use 7 to 15 valid phone characters.';
    if (values.salary !== '' && Number(values.salary) < 0) next.salary = 'Salary cannot be negative.';
    if (values.profileImage && !/^https?:\/\//i.test(values.profileImage)) next.profileImage = 'Enter a valid http(s) image URL.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    if (!validate()) return;
    setSaving(true);
    try {
      await onSubmit({ ...values, salary: Number(values.salary) });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const fields = [
    ['fullName', 'Full Name', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone Number', 'tel'],
    ['department', 'Department', 'text'], ['designation', 'Designation', 'text'], ['salary', 'Salary', 'number'],
    ['joiningDate', 'Joining Date', 'date'], ['profileImage', 'Profile Image URL', 'url'],
  ];

  return (
    <form className="employee-form card" onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert error">{serverError}</div>}
      <div className="form-grid">
        {fields.map(([name, label, type]) => (
          <label key={name} className="form-field">
            <span>{label}{name !== 'profileImage' && ' *'}</span>
            <input name={name} type={type} value={values[name]} onChange={update} min={name === 'salary' ? '0' : undefined} />
            {errors[name] && <small className="field-error">{errors[name]}</small>}
          </label>
        ))}
        <label className="form-field full-width">
          <span>Address *</span>
          <textarea name="address" rows="4" value={values.address} onChange={update} />
          {errors.address && <small className="field-error">{errors.address}</small>}
        </label>
      </div>
      <button className="button button-primary" disabled={saving}>{saving ? 'Saving...' : submitLabel}</button>
    </form>
  );
}
