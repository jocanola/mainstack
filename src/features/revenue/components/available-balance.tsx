export default function AvailableBalance() {
  return (
    <div className="flex flex-col items-start">
    
      <p className="text-gray-600 text-sm mb-2">Available Balance</p>
      <h2 className="text-4xl font-bold text-black mb-4">USD 120,500.00</h2>
      <button type="button" className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-900">
        Withdraw
      </button>
    </div>
  );
}
