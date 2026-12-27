import type { TabListProps } from "../types/types";

function TabList({ children, className="" }: TabListProps) {
  return (
    <div
      className={`tab-list ${className}`}
      role="tablist"
    >
      {children}
    </div>
  );
}

export default TabList;