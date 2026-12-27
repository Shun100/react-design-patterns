import { useContext } from 'react';
import { TabContext } from '../contexts/TabContext';


function useTabsContext() {
  const context = useContext(TabContext);

  if (!context) {
    throw new Error("Tabs components must be used within a Tabs component");
  }

  return context;
}

export default useTabsContext;