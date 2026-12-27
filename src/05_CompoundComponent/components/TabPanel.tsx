import useTabsContext from "../hooks/useTabsContext";
import type { TabPanelProps } from "../types/types";

function TabPanel({ id, children }: TabPanelProps) {
  const { activeTab } = useTabsContext();

  const isActive = activeTab === id;

  if (!isActive) return null;

  return <div className="tab-panel" role="tabpanel">{children}</div>;
}

export default TabPanel;