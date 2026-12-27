import { useContext } from "react";
import type { AuthContextType } from "./types";
import { AuthContext } from "./AuthContext";

/**
 * AuthProviderが共有するcontextを取得するためのCustom Hook
 * @returns context { AuthContextType } - context情報
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) throw new Error("useAuth must used within AuthProvider");

  return context;
}