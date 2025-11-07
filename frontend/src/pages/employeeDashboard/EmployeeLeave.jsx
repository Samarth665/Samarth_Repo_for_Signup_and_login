// Components
import StatusCard from "../../components/employeeDashboard/StatusCard.jsx";

// Styles
import "../../assets/css/employeeDashboard/leave/main.scss";

export default function EmployeeLeave() {
  const leaveStats = [
    { key: "Leaves Available", value: 12, icon: "✅" },
    { key: "Pending Approvals", value: 2, icon: "🕝" },
    { key: "Leaves Taken", value: 3, icon: "📉" },
  ];

  return (
    <>
      <div className="row">
        <StatusCard leaveStats={leaveStats} />
      </div>

      <h2>Apply For Leave</h2>

      <div class="leave-form-card">
        <form action="" class="leave-form">
          <div class="form-group-row">
            <div class="form-group">
              <label for="start-date">Start Date</label>
              <input type="date" id="start-date" name="start-date" />
            </div>
            <div class="form-group">
              <label for="end-date">End Date</label>
              <input type="date" id="end-date" name="end-date" />
            </div>
          </div>

          <div class="form-group">
            <label for="leave-type">Leave Type</label>
            <select id="leave-type" name="leave-type">
              <option value="" disabled selected>
                Select Leave Type
              </option>
              <option value="sick">Sick Leave</option>
              <option value="casual">Casual Leave</option>
              <option value="earned">Earned Leave</option>
            </select>
          </div>

          <div class="form-group">
            <label for="reason">Reason for Leave</label>
            <textarea
              id="reason"
              name="reason"
              rows="4"
              placeholder="Enter reason for leave..."
            ></textarea>
          </div>

          <button type="submit" class="button-white">
            Submit Leave Application
          </button>
        </form>
      </div>
    </>
  );
}
