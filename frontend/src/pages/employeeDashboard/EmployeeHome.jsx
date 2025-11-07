import { useEffect, useState } from "react";

// Components
import Calendar from "../../components/employeeDashboard/Calendar.jsx";

// Styles
import "../../assets/css/employeeDashboard/home/main.scss";

export default function EmployeeHome() {
  const username = localStorage.getItem("loggedInUser");
  const userRole = localStorage.getItem("role");

  // ✅ Combine role + name for greeting display
  const displayName = userRole ? `[ ${userRole} ] :  ${username}` : username;

  const leaveStats = {
    balanceLeaves: 11,
    pendingApproval: 2,
    approvedLeaves: 1,
    completedLeaves: 1,
  };

  const [attributes, setAttributes] = useState([]);
  useEffect(() => {
    const attrs = [
      { color: "#4CAF50", label: "Approved Leaves" },
      { color: "#FFC107", label: "Pending Leaves" },
      { color: "#F44336", label: "Rejected Leaves" },
      { color: "#2196F3", label: "Working Days" },
    ];
    setAttributes(attrs);
  }, []);

  return (
    <>
      {/* 
      Greetings
       */}
      <div className="greetings">
        <h1>{displayName}!</h1>
        <h4>Here's a quick view of your updates</h4>
      </div>

      {/* 
      Quick Actions
       */}
      <div className="quick-actions">
        {/* Leave Details Card */}
        <div className="action-card">
          <div className="card-header">
            <p>Leave Summary</p>
          </div>
          <div className="card-body">
            <p>
              Balance Leaves: <span> {leaveStats.balanceLeaves} </span>
            </p>
            <p>
              Pending Approval: <span> {leaveStats.pendingApproval} </span>
            </p>
            <p>
              Approved Leaves: <span> {leaveStats.approvedLeaves} </span>
            </p>
            <p>
              Completed Leaves: <span> {leaveStats.completedLeaves} </span>
            </p>

            <button className="button-primary">Apply Leave</button>
          </div>
        </div>

        {/* Timesheet Entry Card */}
        <div className="action-card">
          <div className="card-header">
            <p>Timesheet Status</p>
          </div>
          <div className="card-body">
            <button className="button-primary">Clock In</button>
            <button className="button-primary">Clock Out</button>
          </div>
        </div>

        {/* Projects Overview Card */}
        <div className="action-card">
          <div className="card-header">
            <p>Projects Overview</p>
          </div>
          <div className="card-body">
            <p>No ongoing projects listed.</p>
          </div>
        </div>

        {/* Latest Alerts Card */}
        <div className="action-card" id="quick-alerts">
          <div className="card-header">
            <p>Latest Alerts</p>
          </div>
          <div className="card-body">
            <div className="alert">
              <p className="message">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam,
                illum.
              </p>
              <p className="author">- Manager</p>
            </div>
            <div className="alert">
              <p className="message">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam,
                illum.
              </p>
              <p className="author">- Manager</p>
            </div>
          </div>
        </div>
      </div>

      {/* 
      Calendar
      */}
      <div className="view-leaves-section">
        <h2>Check Your Leaves</h2>

        <div className="calendar-container">
          <Calendar />

          <div className="calendar-attributes">
            {attributes.map((attr, i) => (
              <div className="attr-item" key={i}>
                <span
                  className="color"
                  style={{ background: attr.color }}
                ></span>
                <span>{attr.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
