import "../../assets/css/employeeDashboard/leave/StatusCard.scss";

export default function StatusCard({ leaveStats = [] }) {
  return (
    <>
      {leaveStats.map((item) => (
        <div class="leave-status-card">
          <div class="icon"> {item.icon} </div>
          <div class="details">
            <p class="key"> {item.key} </p>
            <p class="value"> {item.value} </p>
          </div>
        </div>
      ))}
    </>
  );
}
