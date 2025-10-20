"use client";

import { useState } from "react";

import Sidebar from "src/features/revenue/components/sidebar";
import AvailableBalance from "src/features/revenue/components/available-balance";
import RevenueChart from "src/features/revenue/components/revenue-chart";
import BalanceMetrics from "src/features/revenue/components/balance-metrics";
import TransactionsList from "src/features/revenue/components/transactions-list";
import FilterDrawer from "src/features/revenue/components/filter-drawer";
import Navigation from "src/features/revenue/components/navigation";
import { FilterProvider } from "src/features/revenue/context/filter-context";

export default function Revenue() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <FilterProvider>
      <div className="min-h-screen bg-white p-6">
        <Navigation />
        {/* Spacer for fixed navigation */}
        <div className="h-16" />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 px-8 pt-8">
            <div className="max-w-[1159px] w-[80%] mx-auto">
              <div className="mb-12">
                <div className="grid grid-cols-[1fr_auto] gap-8 items-start mb-8">
                  <div className="flex flex-col gap-6">
                    <AvailableBalance />
                    <RevenueChart />
                  </div>
                  <BalanceMetrics />
                </div>
              </div>
              <TransactionsList
                onFilterClick={() => setIsFilterOpen(true)}
              />
            </div>
          </main>
        </div>
        <FilterDrawer
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
        />
      </div>
    </FilterProvider>
  );
}
