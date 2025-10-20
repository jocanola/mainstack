"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { FilterState } from "../components/filter-drawer";

// Define action types
export enum FilterActionTypes {
  SET_FILTERS = "SET_FILTERS",
  RESET_FILTERS = "RESET_FILTERS",
  UPDATE_DATE_RANGE = "UPDATE_DATE_RANGE",
  UPDATE_TRANSACTION_TYPE = "UPDATE_TRANSACTION_TYPE",
  UPDATE_TRANSACTION_STATUS = "UPDATE_TRANSACTION_STATUS",
  UPDATE_TIME_FILTER = "UPDATE_TIME_FILTER",
}

// Define action interfaces
type FilterAction =
  | { type: FilterActionTypes.SET_FILTERS; payload: FilterState }
  | { type: FilterActionTypes.RESET_FILTERS }
  | { type: FilterActionTypes.UPDATE_DATE_RANGE; payload: { start: string; end: string } }
  | { type: FilterActionTypes.UPDATE_TRANSACTION_TYPE; payload: string[] }
  | { type: FilterActionTypes.UPDATE_TRANSACTION_STATUS; payload: string[] }
  | { type: FilterActionTypes.UPDATE_TIME_FILTER; payload: string };

// Initial state
export const initialFilterState: FilterState = {
  dateRange: {
    start: "",
    end: "",
  },
  transactionType: [],
  transactionStatus: [],
  timeFilter: "",
};

// Create context
interface FilterContextType {
  state: FilterState;
  dispatch: React.Dispatch<FilterAction>;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

// Reducer function
function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case FilterActionTypes.SET_FILTERS:
      return action.payload;
    case FilterActionTypes.RESET_FILTERS:
      return initialFilterState;
    case FilterActionTypes.UPDATE_DATE_RANGE:
      return {
        ...state,
        dateRange: action.payload,
      };
    case FilterActionTypes.UPDATE_TRANSACTION_TYPE:
      return {
        ...state,
        transactionType: action.payload,
      };
    case FilterActionTypes.UPDATE_TRANSACTION_STATUS:
      return {
        ...state,
        transactionStatus: action.payload,
      };
    case FilterActionTypes.UPDATE_TIME_FILTER:
      return {
        ...state,
        timeFilter: action.payload,
      };
    default:
      return state;
  }
}

// Provider component
interface FilterProviderProps {
  children: ReactNode;
}

export function FilterProvider({ children }: FilterProviderProps) {
  const [state, dispatch] = useReducer(filterReducer, initialFilterState);

  return (
    <FilterContext.Provider value={{ state, dispatch }}>
      {children}
    </FilterContext.Provider>
  );
}

// Custom hook for using the filter context
export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
}