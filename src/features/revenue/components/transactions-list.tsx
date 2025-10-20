"use client";

import { useMemo } from "react";
import { useGetTransactions } from "../hooks/useRevenue";
import {
  useFilter,
  initialFilterState,
  FilterActionTypes,
} from "../context/filter-context";
import Image from "next/image";

interface TransactionsListProps {
  onFilterClick: () => void;
}

export default function TransactionsList({
  onFilterClick,
}: TransactionsListProps) {
  const { data: transactions, isPending, isError } = useGetTransactions();
  const { state: filters, dispatch } = useFilter();

  // Check if any filters are actively applied
  const areFiltersApplied = useMemo(() => {
    // Check if transaction types differ from initial state
    const typesChanged =
      filters.transactionType.length !==
        initialFilterState.transactionType.length ||
      !filters.transactionType.every((type) =>
        initialFilterState.transactionType.includes(type)
      );

    // Check if transaction statuses differ from initial state
    const statusesChanged =
      filters.transactionStatus.length !==
        initialFilterState.transactionStatus.length ||
      !filters.transactionStatus.every((status) =>
        initialFilterState.transactionStatus.includes(status)
      );

    // Check if date range differs from initial state
    const dateRangeChanged =
      filters.dateRange.start !== initialFilterState.dateRange.start ||
      filters.dateRange.end !== initialFilterState.dateRange.end;

    // Check if time filter differs from initial state
    const timeFilterChanged =
      filters.timeFilter !== initialFilterState.timeFilter;

    return (
      typesChanged || statusesChanged || dateRangeChanged || timeFilterChanged
    );
  }, [filters]);

  // Apply filters to transactions
  const filteredTransactions = useMemo(() => {
    if (!transactions) return [];

    return transactions.filter((tx) => {
      // Filter by transaction type if any selected
      if (
        filters.transactionType.length > 0 &&
        !filters.transactionType.includes(tx.type)
      ) {
        return false;
      }

      // Filter by transaction status if any selected
      if (
        filters.transactionStatus.length > 0 &&
        !filters.transactionStatus.includes(tx.status)
      ) {
        return false;
      }

      // Filter by date range
      if (filters.dateRange.start && filters.dateRange.end) {
        const txDate = new Date(tx.date);
        const startDate = new Date(filters.dateRange.start);
        const endDate = new Date(filters.dateRange.end);

        if (txDate < startDate || txDate > endDate) {
          return false;
        }
      }

      // Filter by time filter
      if (filters.timeFilter) {
        const today = new Date();
        const txDate = new Date(tx.date);

        if (filters.timeFilter === "Today") {
          return txDate.toDateString() === today.toDateString();
        } else if (filters.timeFilter === "Last 7 days") {
          const sevenDaysAgo = new Date(today);
          sevenDaysAgo.setDate(today.getDate() - 7);
          return txDate >= sevenDaysAgo;
        } else if (filters.timeFilter === "This month") {
          return (
            txDate.getMonth() === today.getMonth() &&
            txDate.getFullYear() === today.getFullYear()
          );
        } else if (filters.timeFilter === "Last 3 months") {
          const threeMonthsAgo = new Date(today);
          threeMonthsAgo.setMonth(today.getMonth() - 3);
          return txDate >= threeMonthsAgo;
        }
      }

      return true;
    });
  }, [transactions, filters]);

  if (isPending) return <div>Loading transactions...</div>;
  if (isError || !transactions) return <div>Failed to load transactions.</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-black">
            {filteredTransactions.length} Transactions
          </h3>
          <p className="text-gray-600 text-sm">Your filtered transactions</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onFilterClick}
            className="px-5 py-3 flex items-center  bg-[#EFF1F6] text-[#131316] rounded-[100px]  font-semibold text-[16px] "
          >
            Filter
            <Image
              src="/assets/icons/expand_more.svg"
              alt="Filter icon"
              width={24}
              height={24}
            />
          </button>
          <button
            type="button"
            className="px-5 py-3 flex items-center bg-[#EFF1F6] text-[#131316] rounded-[100px] font-semibold text-[16px]  "
          >
            Export list
            <Image
              src="/assets/icons/download.svg"
              alt="Filter icon"
              width={24}
              height={24}
            />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {transactions.length === 0 ? (
          <div className="p-6 text-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">No transactions available</p>
          </div>
        ) : filteredTransactions.length === 0 && areFiltersApplied ? (
          <div className="p-6 text-center bg-gray-50 rounded-lg flex flex-col items-center justify-center py-10">
            <Image
              src="/file.svg"
              alt="No transactions"
              width={64}
              height={64}
              className="mb-4"
            />
            <p className="text-gray-500 font-medium">
              No matching transaction found
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Change your filters to see more results, or add a new product.
            </p>
            <button
              onClick={() =>
                dispatch({ type: FilterActionTypes.RESET_FILTERS })
              }
              type="button"
              className="mt-6 px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition-colors"
            >
              Clear Filter
            </button>
          </div>
        ) : (
          filteredTransactions.map((tx, idx) => {
            // Determine icon and color based on type/status
            const isDeposit = tx.type === "deposit";
            const isSuccessful = tx.status === "successful";

            const bgColor = isDeposit ? "bg-green-100" : "bg-red-100";
            const textColor = isDeposit ? "text-green-600" : "text-red-600";
            return (
              <div
                key={tx.payment_reference || idx}
                className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full ${bgColor} flex items-center justify-center text-sm font-bold ${textColor}`}
                  >
                    <Image
                      src={
                        isDeposit
                          ? "/assets/icons/call_received.svg"
                          : "/assets/icons/call_made.svg"
                      }
                      alt={isDeposit ? "Deposit" : "Withdrawal"}
                      width={24}
                      height={24}
                    />
                  </div>
                  <div>
                    {isDeposit && (
                      <p className="font-medium text-black">
                        {tx.metadata?.product_name || tx.metadata?.name}
                      </p>
                    )}
                    {isDeposit && tx.metadata?.name && (
                      <p className="text-gray-600 text-sm">
                        {tx.metadata?.name}
                      </p>
                    )}

                    {!isDeposit && (
                      <p className="font-medium text-black">Cash withdrawal</p>
                    )}
                    {!isDeposit && isSuccessful && (
                      <p className="text-green-600 text-xs font-medium">
                        Successful
                      </p>
                    )}

                    {!isDeposit && tx.status === "pending" && (
                      <p className="text-yellow-600 text-xs font-medium">
                        Pending
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-black">USD {tx.amount}</p>
                  <p className="text-gray-600 text-sm">{tx.date}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
