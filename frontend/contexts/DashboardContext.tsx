
"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type FilterType =
  | "Today"
  | "7 Days"
  | "30 Days"
  | "3 Months"
  | "6 Months"
  | "1 Year";

interface DashboardContextType {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

const DashboardContext =
  createContext<DashboardContextType | null>(null);

export function DashboardProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [filter, setFilter] =
    useState<FilterType>("30 Days");

  return (
    <DashboardContext.Provider
      value={{
        filter,
        setFilter,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboard must be used inside DashboardProvider"
    );
  }

  return context;
}

