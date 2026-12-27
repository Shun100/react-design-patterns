import { createContext } from "react";
import type { TabContextType } from "../types/types";

/**
 * React 19では、Contextオブジェクト自体をProviderとして利用可能。
 * これによって、`.Provider`を記述する必要が無くなり、簡潔に書けるようになった。
 * 
 * - React 18まで
 * ```tsx
 * <TabContext.Provider value={contextValue}>
 *  {children}
 * </TabContext.Provider>
 * ```
 * 
 * - React 19以降
 * ```tsx
 * <TabContext value={contextValue}>
 *  {children}
 * </TabContext>
 */

export const TabContext = createContext<TabContextType | null>(null);