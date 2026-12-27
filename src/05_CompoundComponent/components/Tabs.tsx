import { useState } from "react";
import type { TabsProps, TabId, TabContextType } from "../types/types";
import { TabContext } from "../contexts/TabContext";

function Tabs({
  children,
  defaultTab = null,
  onChange
}: TabsProps) {
  const [activeTab, setActiveTab] = useState<TabId | null>(defaultTab);

  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const contextValue: TabContextType = {
    activeTab,
    setActiveTab: handleTabChange
  };

  return (
    <TabContext value={contextValue}>
      <div className="tabs-container">
        {children}
      </div>
    </TabContext>
  );
}

export default Tabs;