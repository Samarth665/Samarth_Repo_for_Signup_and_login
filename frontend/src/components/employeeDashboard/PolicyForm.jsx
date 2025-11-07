import { useState } from "react";

// Styles
import "../../assets/css/employeeDashboard/policies/policyForm.scss";

const emptyPolicy = {
  title: "",
  category: "",
  department: "",
  approver: "",
  effectiveDate: "",
  description: "",
  status: "Active",
};

export default function PolicyForm({ onAddPolicy }) {
  const [form, setForm] = useState(emptyPolicy);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // remove field-specific error
  };

  const validateForm = () => {
    let newErrors = {};
    if (!form.title) newErrors.title = "Title is required.";
    if (!form.category) newErrors.category = "Category is required.";
    if (!form.department) newErrors.department = "Department is required.";
    if (!form.approver) newErrors.approver = "Approver is required.";
    if (!form.effectiveDate)
      newErrors.effectiveDate = "Effective Date is required.";
    if (!form.description) newErrors.description = "Description is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!validateForm()) return;

    setLoading(true);
    try {
      await onAddPolicy(form);
      setForm(emptyPolicy);
      alert("✅ Policy added successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Error adding policy. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="policy-form" onSubmit={handleSubmit} noValidate>
      <h3>📘 Add New Policy</h3>
      <p className="form-subtitle">
        Fill in all the details below carefully to create a new company policy.
      </p>

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          disabled={loading}
          required
          className={errors.title ? "input-error" : ""}
        />
        {errors.title && <p className="error-msg">{errors.title}</p>}
      </label>

      <label>
        Category
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          disabled={loading}
          required
          className={errors.category ? "input-error" : ""}
        />
        {errors.category && <p className="error-msg">{errors.category}</p>}
      </label>

      <label>
        Department
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          disabled={loading}
          required
          className={errors.department ? "input-error" : ""}
        />
        {errors.department && <p className="error-msg">{errors.department}</p>}
      </label>

      <label>
        Approver
        <input
          name="approver"
          value={form.approver}
          onChange={handleChange}
          disabled={loading}
          required
          className={errors.approver ? "input-error" : ""}
        />
        {errors.approver && <p className="error-msg">{errors.approver}</p>}
      </label>

      <label>
        Effective Date
        <input
          type="date"
          name="effectiveDate"
          value={form.effectiveDate}
          onChange={handleChange}
          disabled={loading}
          required
          className={errors.effectiveDate ? "input-error" : ""}
        />
        {errors.effectiveDate && (
          <p className="error-msg">{errors.effectiveDate}</p>
        )}
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          disabled={loading}
          required
          className={errors.description ? "input-error" : ""}
        />
        {errors.description && (
          <p className="error-msg">{errors.description}</p>
        )}
      </label>

      <label>
        Status
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          disabled={loading}
        >
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="Archived">Archived</option>
        </select>
      </label>

      <button type="submit" className="button-white" disabled={loading}>
        {loading ? "Adding..." : "✨ Add Policy"}
      </button>
    </form>
  );
}
