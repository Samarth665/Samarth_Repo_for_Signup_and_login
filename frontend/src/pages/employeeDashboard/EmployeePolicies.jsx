import { useEffect, useState } from "react";
import Tabs from "../../components/employeeDashboard/Tabs.jsx";
import PolicyStats from "../../components/employeeDashboard/PolicyStats.jsx";
import PolicyList from "../../components/employeeDashboard/PolicyList.jsx";
import PolicyForm from "../../components/employeeDashboard/PolicyForm.jsx";

import "../../assets/css/employeeDashboard/policies/main.scss";

export default function EmployeePolicies() {
  const [policies, setPolicies] = useState([]);
  const [selectedTab, setSelectedTab] = useState(0);
  const [role, setRole] = useState("user");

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
  }, []);

  async function addPolicy(policy) {
    
  }

  async function updatePolicy(updatedPolicy) {
    
  }

  async function deletePolicy(id) {
    
  }

  const tabs = ["Statistics", "Policies", "Add Policy"];

  return (
    <>
      <h1>Company Policies</h1>

      <div className="policies-dashboard-card">
        <div className="header">
          <Tabs
            tabs={tabs}
            selectedTab={selectedTab}
            onSelectTab={setSelectedTab}
          />

          <div className="role-selector">
            <span>Role: </span>
            <select onChange={(e) => setRole(e.target.value)} value={role}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>

        {selectedTab === 0 && <PolicyStats policies={policies} />}

        {selectedTab === 1 && (
          <PolicyList
            policies={policies}
            role={role}
            onUpdatePolicy={updatePolicy}
            onDeletePolicy={deletePolicy}
          />
        )}

        {selectedTab === 2 && role === "admin" && (
          <PolicyForm onAddPolicy={addPolicy} />
        )}

        {selectedTab === 2 && role !== "admin" && (
          <p>You must be an admin to add policies.</p>
        )}
      </div>
    </>
  );
}
