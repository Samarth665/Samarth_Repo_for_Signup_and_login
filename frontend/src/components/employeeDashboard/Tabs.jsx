// Style
import "../../assets/css/employeeDashboard/policies/tabs.scss";

export default function Tabs({ tabs, selectedTab, onSelectTab }) {
  return (
    <div className="tabs">
      {tabs.map((tab, i) => (
        <button
          key={i}
          className={`tab-button ${selectedTab === i ? "active" : ""}`}
          onClick={() => onSelectTab(i)}
          type="button"
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
