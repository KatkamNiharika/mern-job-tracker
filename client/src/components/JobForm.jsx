import { useState } from "react";
import { Link } from "react-router-dom";
import { JOB_STATUSES, JOB_TYPES } from "../utils/constants";

const emptyJob = {
  company: "",
  role: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  appliedDate: new Date().toISOString().slice(0, 10),
  description: "",
};

// Shared by the Add and Edit pages
function JobForm({ title, initialValues, submitLabel, savingLabel, onSubmit, error }) {
  const [formData, setFormData] = useState({ ...emptyJob, ...initialValues });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(formData);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h1>{title}</h1>

      {error && <p className="error-message" role="alert">{error}</p>}

      <label>
        Company
        <input name="company" value={formData.company} onChange={handleChange} required />
      </label>

      <label>
        Job role
        <input name="role" value={formData.role} onChange={handleChange} required />
      </label>

      <label>
        Location
        <input name="location" value={formData.location} onChange={handleChange} />
      </label>

      <div className="form-row">
        <label>
          Job type
          <select name="jobType" value={formData.jobType} onChange={handleChange}>
            {JOB_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select name="status" value={formData.status} onChange={handleChange}>
            {JOB_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Applied date
        <input type="date" name="appliedDate" value={formData.appliedDate} onChange={handleChange} />
      </label>

      <label>
        Notes
        <textarea name="description" rows="4" maxLength="1000" value={formData.description} onChange={handleChange} />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? savingLabel : submitLabel}
        </button>
        <Link to="/dashboard" className="btn btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}

export default JobForm;
