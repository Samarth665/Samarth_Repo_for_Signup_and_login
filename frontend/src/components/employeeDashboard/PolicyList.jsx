import { useEffect, useState } from "react";

// Styles
import "../../assets/css/employeeDashboard/policies/policyList.scss";

export default function PolicyList({ role }) {
  const [policies, setPolicies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [editPolicyId, setEditPolicyId] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const data = [
      {
        id: 101,
        title: "Attendance Policy",
        category: "HR",
        department: "Human Resources",
        approver: "Alice Johnson",
        effectiveDate: "2025-01-15",
        description: "Staff attendance, leaves, and punctuality rules.",
        lastUpdated: "2025-09-10",
        status: "Active",
      },
      {
        id: 102,
        title: "IT Security Policy",
        category: "IT",
        department: "Information Technology",
        approver: "Bob Smith",
        effectiveDate: "2025-03-01",
        description: "Password management and device usage guidelines.",
        lastUpdated: "2025-09-01",
        status: "Active",
      },
      {
        id: 103,
        title: "Remote Work Policy",
        category: "Operations",
        department: "Operations",
        approver: "Carol White",
        effectiveDate: "2025-06-01",
        description: "Eligibility and expectations for remote work.",
        lastUpdated: "2025-08-15",
        status: "Draft",
      },
      {
        id: 104,
        title: "Data Protection Policy",
        category: "Compliance",
        department: "Legal",
        approver: "David Brown",
        effectiveDate: "2024-12-20",
        description: "Standards for data handling and GDPR compliance.",
        lastUpdated: "2025-09-05",
        status: "Active",
      },
      {
        id: 105,
        title: "Social Media Policy",
        category: "Communications",
        department: "Marketing",
        approver: "Emily Clark",
        effectiveDate: "2023-11-10",
        description: "Guidelines for professional social media use.",
        lastUpdated: "2025-07-23",
        status: "Archived",
      },
      {
        id: 106,
        title: "Expense Reimbursement",
        category: "Finance",
        department: "Accounting",
        approver: "Frank Kostas",
        effectiveDate: "2024-09-01",
        description: "Policy covering expense reporting and reimbursements.",
        lastUpdated: "2025-09-11",
        status: "Active",
      },
      {
        id: 107,
        title: "Workplace Safety",
        category: "Safety",
        department: "Facilities",
        approver: "Grace Lee",
        effectiveDate: "2025-02-01",
        description: "Health and safety rules for the workplace environment.",
        lastUpdated: "2025-08-20",
        status: "Active",
      },
    ];
    setPolicies(data);
    setLoading(false);
  }, []);

  if (loading) return <div>Loading policies...</div>;

  // Get filter options (unique categories)
  const categories = [
    "All",
    ...Array.from(new Set(policies.map((p) => p.category))),
  ];

  // Filter/search logic
  const filteredPolicies = policies.filter((p) => {
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      p.title.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.department.toLowerCase().includes(search) ||
      p.approver.toLowerCase().includes(search);
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Editing logic
  const startEditing = (policy) => {
    setEditPolicyId(policy.id);
    setEditedData({ ...policy });
  };
  const cancelEditing = () => {
    setEditPolicyId(null);
    setEditedData({});
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData((old) => ({ ...old, [name]: value }));
  };
  const saveEdited = async () => {
    try {
      const res = await fetch(
        `http://localhost:5189/api/policies/${editPolicyId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editedData),
        }
      );
      if (!res.ok) throw new Error("Failed to save policy");
      setPolicies((old) =>
        old.map((p) => (p.id === editPolicyId ? editedData : p))
      );
      cancelEditing();
    } catch (error) {
      alert("Error saving policy: " + error.message);
    }
  };
  const deletePolicy = async (id) => {
    if (!window.confirm("Are you sure you want to delete this policy?")) return;
    try {
      const res = await fetch(`http://localhost:5189/api/policies/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete policy");
      setPolicies((old) => old.filter((p) => p.id !== id));
    } catch (error) {
      alert("Error deleting policy: " + error.message);
    }
  };

  return (
    <div className="policies-list">
      <h3>Company Policies</h3>

      <div className="search">
        <input
          type="text"
          placeholder="Search by Title, Category, Department, or Approver"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <label>
          <span>Category: </span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </label>

        <button
          className="button-white"
          onClick={() => {
            setSelectedCategory("All");
            setSearchTerm("");
          }}
        >
          Reset
        </button>
      </div>

      <table className="policy-table">
        <thead
          style={{
            position: "sticky",
            top: 0,
            background: "#fafbfc",
            zIndex: 2,
          }}
        >
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Department</th>
            <th>Approver</th>
            <th>Effective</th>
            <th>Status</th>
            <th>Last Updated</th>
            <th>Description</th>
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filteredPolicies.length === 0 && (
            <tr>
              <td
                colSpan={role === "admin" ? 10 : 9}
                style={{
                  textAlign: "center",
                  color: "#888",
                  fontStyle: "italic",
                }}
              >
                No policies found for selected filters/search.
              </td>
            </tr>
          )}
          {filteredPolicies.map((policy) =>
            editPolicyId === policy.id ? (
              <tr key={policy.id}>
                <td>{policy.id}</td>
                <td>
                  <input
                    name="title"
                    value={editedData.title}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    name="category"
                    value={editedData.category}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    name="department"
                    value={editedData.department}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    name="approver"
                    value={editedData.approver}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    type="date"
                    name="effectiveDate"
                    value={editedData.effectiveDate}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <select
                    name="status"
                    value={editedData.status}
                    onChange={handleChange}
                  >
                    <option>Active</option>
                    <option>Draft</option>
                    <option>Archived</option>
                  </select>
                </td>
                <td>{policy.lastUpdated}</td>
                <td>
                  <input
                    name="description"
                    value={editedData.description}
                    onChange={handleChange}
                  />
                </td>
                {role === "admin" && (
                  <td>
                    <button className="button-success" onClick={saveEdited}>
                      Save
                    </button>
                    <button className="button-white" onClick={cancelEditing}>
                      Cancel
                    </button>
                  </td>
                )}
              </tr>
            ) : (
              <tr key={policy.id}>
                <td
                  style={{
                    minWidth: 50,
                  }}
                >
                  {policy.id}
                </td>
                <td
                  style={{
                    maxWidth: 140,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {policy.title}
                </td>
                <td>{policy.category}</td>
                <td>{policy.department}</td>
                <td>{policy.approver}</td>
                <td>{policy.effectiveDate}</td>
                <td>
                  <span className={`badge ${policy.status.toLowerCase()}`}>
                    {policy.status}
                  </span>
                </td>
                <td>{policy.lastUpdated}</td>
                <td
                  style={{
                    maxWidth: 200,
                    overflow: "auto",
                    whiteSpace: "normal",
                  }}
                >
                  {policy.description}
                </td>
                {role === "admin" && (
                  <td>
                    <button
                      className="button-primary"
                      onClick={() => startEditing(policy)}
                    >
                      Edit
                    </button>
                    <button
                      className="button-danger"
                      onClick={() => deletePolicy(policy.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
