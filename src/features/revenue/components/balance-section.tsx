"use client";

import { useGetWallet } from "../hooks/useRevenue";

export default function BalanceSection() {
  const { data: wallet, isLoading } = useGetWallet();

  // Format currency with USD and commas
  const formatCurrency = (amount: number = 0) => {
    return `USD ${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Skeleton loading component
  const SkeletonLoader = () => (
    <div className="h-8 bg-gray-200 animate-pulse rounded w-32"></div>
  );

  return (
    <>
      {/* Left Section: Available Balance */}
      <div className="flex flex-col items-start">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
        </div>
        <p className="text-gray-600 text-sm mb-2">Available Balance</p>
        {isLoading ? (
          <div className="h-10 bg-gray-200 animate-pulse rounded w-48 mb-4"></div>
        ) : (
          <h2 className="text-4xl font-bold text-black mb-4">
            {formatCurrency(wallet?.balance)}
          </h2>
        )}
        <button type="button" className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-900">
          Withdraw
        </button>
      </div>

      {/* Right Section: Balance Metrics */}
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-gray-600 text-sm">Ledger Balance</p>
            <span className="text-gray-400 text-xs">ⓘ</span>
          </div>
          {isLoading ? <SkeletonLoader /> : (
            <p className="text-2xl font-bold text-black">
              {formatCurrency(wallet?.ledger_balance)}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-gray-600 text-sm">Total Payout</p>
            <span className="text-gray-400 text-xs">ⓘ</span>
          </div>
          {isLoading ? <SkeletonLoader /> : (
            <p className="text-2xl font-bold text-black">
              {formatCurrency(wallet?.total_payout)}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-gray-600 text-sm">Total Revenue</p>
            <span className="text-gray-400 text-xs">ⓘ</span>
          </div>
          {isLoading ? <SkeletonLoader /> : (
            <p className="text-2xl font-bold text-black">
              {formatCurrency(wallet?.total_revenue)}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-gray-600 text-sm">Pending Payout</p>
            <span className="text-gray-400 text-xs">ⓘ</span>
          </div>
          {isLoading ? <SkeletonLoader /> : (
            <p className="text-2xl font-bold text-black">
              {formatCurrency(wallet?.pending_payout)}
            </p>
          )}
        </div>
      </div>
    </>
  )
}
