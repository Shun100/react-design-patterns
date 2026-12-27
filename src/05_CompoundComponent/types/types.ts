import type { ReactNode } from "react";

export type TabId = string | number;

export type TabContextType = {
  activeTab: TabId | null;
  setActiveTab: (id: TabId) => void;
};

export type TabsProps = {
  children: ReactNode;
  defaultTab?: TabId | null;
  onChange?: (tabId: TabId) => void;
};

export type TabListProps = {
  children: ReactNode;
  className?: string;
};

export type TabProps = {
  id: TabId;
  children: ReactNode;
  disabled?: boolean;
};

export type TabPanelProps = {
  id: TabId;
  children: ReactNode;
};