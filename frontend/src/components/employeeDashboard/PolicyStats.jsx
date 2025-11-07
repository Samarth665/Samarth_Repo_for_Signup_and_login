// Styles
import "../../assets/css/employeeDashboard/policies/policyStats.scss";

export default function PolicyStats({ policies }) {
  const total = policies.length;
  const active = policies.filter((p) => p.status === "Active").length;
  const draft = policies.filter((p) => p.status === "Draft").length;
  const archived = policies.filter((p) => p.status === "Archived").length;
  return (
    <div className="stats-container">
      <h3>Policy Status Overview</h3>
      <div className="stats-cards">
        <div className="card total">
          <div className="number">{total}</div>
          <div>Total Policies</div>
        </div>
        <div className="card active">
          <div className="number">{active}</div>
          <div>Active</div>
        </div>
        <div className="card draft">
          <div className="number">{draft}</div>
          <div>Draft</div>
        </div>
        <div className="card archived">
          <div className="number">{archived}</div>
          <div>Archived</div>
        </div>
      </div>
    </div>
  );
}
