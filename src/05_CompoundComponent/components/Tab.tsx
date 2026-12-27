import useTabsContext from "../hooks/useTabsContext";
import type { TabProps } from "../types/types";

function Tab({
  id,
  children,
  disabled = false
}: TabProps) {
  const { activeTab, setActiveTab } = useTabsContext();

  const isActive = activeTab === id;

  return (
    <button
      type="button"
      className={`tab ${isActive ? 'active' : ''} ${
        disabled ? 'disabled' : ''
      }`}
      onClick={() => setActiveTab(id)}
      role="tab"
      aria-selected={isActive}
      aria-disabled={disabled}
      disabled={disabled}
      tabIndex={isActive ? 0 : -1}
    >
      {children}
    </button>
  );
}

export default Tab;