/** biome-ignore-all lint/a11y: filter drawer accessibility */
"use client";

import { useState, useEffect } from "react";
import {
  useFilter,
  FilterActionTypes,
  initialFilterState,
} from "../context/filter-context";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import * as Popover from "@radix-ui/react-popover";
import "react-day-picker/dist/style.css";

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface FilterState {
  dateRange: {
    start: string;
    end: string;
  };
  transactionType: string[];
  transactionStatus: string[];
  timeFilter: string;
}

export default function FilterDrawer({ isOpen, onClose }: FilterDrawerProps) {
  const { state: globalFilters, dispatch } = useFilter();
  // Local state for editing filters without immediately affecting global state
  const [localFilters, setLocalFilters] = useState<FilterState>(globalFilters);

  // Update local filters when global filters change or drawer opens
  useEffect(() => {
    if (isOpen) {
      setLocalFilters(globalFilters);
    }
  }, [globalFilters, isOpen]);

  const [expandedType, setExpandedType] = useState(true);
  const [expandedStatus, setExpandedStatus] = useState(true);

  const timeFilters = ["Today", "Last 7 days", "This month", "Last 3 months"];
  const transactionTypes = ["deposit", "withdrawal"];
  const transactionStatuses = ["successful", "pending", "failed"];

  const handleTimeFilter = (filter: string) => {
    setLocalFilters({ ...localFilters, timeFilter: filter });
  };

  const handleTypeToggle = (type: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      transactionType: prev.transactionType.includes(type)
        ? prev.transactionType.filter((t) => t !== type)
        : [...prev.transactionType, type],
    }));
  };

  const handleStatusToggle = (status: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      transactionStatus: prev.transactionStatus.includes(status)
        ? prev.transactionStatus.filter((s) => s !== status)
        : [...prev.transactionStatus, status],
    }));
  };

  const handleClear = () => {
    // Reset to initial state
    setLocalFilters({
      ...initialFilterState,
      transactionType: [],
      transactionStatus: [],
      timeFilter: "",
    });
  };

  const handleApply = () => {
    // Update global state with local filters
    dispatch({ type: FilterActionTypes.SET_FILTERS, payload: localFilters });
    onClose();
  };

  const getDisplayText = (items: string[]) => {
    if (items.length === 0) return "Select items...";
    if (items.length === 1) return items[0];
    return `${items[0]}, ${items[1]}${
      items.length > 2 ? `, +${items.length - 2}` : ""
    }`;
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-white bg-opacity-50 z-40 transition-opacity "
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 rounded-[20px] mr-6 top-6 h-[calc(100vh-48px)] w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-black">Filter</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl leading-none w-6 h-6 flex items-center justify-center"
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div className="flex-1  space-y-6">
            {/* Quick Filters */}
            <div>
              <div className="flex overflow-y-hidden gap-2">
                {timeFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => handleTimeFilter(filter)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      localFilters.timeFilter === filter
                        ? "bg-[#EFF1F6] text-black"
                        : "bg-white text-[#56616B] hover:bg-gray-50 border border-gray-200"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Range */}
            <div>
              <h3 className="text-sm font-semibold text-black mb-3">
                Date Range
              </h3>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Popover.Root>
                    <Popover.Trigger asChild>
                      <button className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent flex justify-between items-center">
                        <span>
                          {localFilters.dateRange.start || "Start Date"}
                        </span>
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </button>
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Content className="bg-white p-2 rounded-lg shadow-lg z-50">
                        <DayPicker
                          mode="single"
                          selected={
                            localFilters.dateRange.start
                              ? new Date(localFilters.dateRange.start)
                              : undefined
                          }
                          onSelect={(date) =>
                            setLocalFilters({
                              ...localFilters,
                              dateRange: {
                                ...localFilters.dateRange,
                                start: date ? format(date, "yyyy-MM-dd") : "",
                              },
                            })
                          }
                          className="border-none"
                        />
                      </Popover.Content>
                    </Popover.Portal>
                  </Popover.Root>
                </div>
                <div className="flex-1 relative">
                  <Popover.Root>
                    <Popover.Trigger asChild>
                      <button className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent flex justify-between items-center">
                        <span>{localFilters.dateRange.end || "End Date"}</span>
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </button>
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Content className="bg-white p-2 rounded-lg shadow-lg z-50">
                        <DayPicker
                          mode="single"
                          selected={
                            localFilters.dateRange.end
                              ? new Date(localFilters.dateRange.end)
                              : undefined
                          }
                          onSelect={(date) =>
                            setLocalFilters({
                              ...localFilters,
                              dateRange: {
                                ...localFilters.dateRange,
                                end: date ? format(date, "yyyy-MM-dd") : "",
                              },
                            })
                          }
                          className="border-none"
                          fromDate={
                            localFilters.dateRange.start
                              ? new Date(localFilters.dateRange.start)
                              : undefined
                          }
                        />
                      </Popover.Content>
                    </Popover.Portal>
                  </Popover.Root>
                </div>
              </div>
            </div>

            {/* Transaction Type */}
            <div>
              <h3 className="text-sm font-semibold text-black mb-3">
                Transaction Type
              </h3>
              <div className="relative mb-4">
                <button
                  onClick={() => setExpandedType(!expandedType)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm text-black">
                    {getDisplayText(localFilters.transactionType)}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedType ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>
              {expandedType && (
                <div className="space-y-3">
                  {transactionTypes.map((type) => (
                    <label
                      key={type}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={localFilters.transactionType.includes(type)}
                        onChange={() => handleTypeToggle(type)}
                        className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black accent-black"
                      />
                      <span className="text-sm text-black">{type}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Transaction Status */}
            <div>
              <h3 className="text-sm font-semibold text-black mb-3">
                Transaction Status
              </h3>
              <div className="relative mb-4">
                <button
                  onClick={() => setExpandedStatus(!expandedStatus)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm text-black">
                    {getDisplayText(localFilters.transactionStatus)}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedStatus ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>
              {expandedStatus && (
                <div className="space-y-3">
                  {transactionStatuses.map((status) => (
                    <label
                      key={status}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={localFilters.transactionStatus.includes(
                          status
                        )}
                        onChange={() => handleStatusToggle(status)}
                        className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black accent-black"
                      />
                      <span className="text-sm text-black">{status}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-100 mt-6">
            <button
              onClick={handleClear}
              className="px-6 flex-1/2 py-3 text-sm font-medium text-black bg-white hover:bg-gray-50 transition-colors"
            >
              Clear
            </button>
            <button
              onClick={handleApply}
              className="flex-1/2 px-6 py-3 bg-black text-white rounded-full text-sm font-semibold hover:bg-gray-900 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
