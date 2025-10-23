import React from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {calculateDailyPoints} from "./../../utils/calculateDailyPoints";

type Transaction = {
  type: "payment" | "credit";
  amount: string;
  transactionName: string;
  transactionDescription: string;
  date: string;
  isPending: boolean;
  authorizedUser?: string | null;
  icon: string;
};

type WalletData = {
  cardLimit: string;
  cardBalance: string;
  available: string;
  paymentDue: string;
  dailyPoints: string;
  transactions: Transaction[];
};

interface Props {
  data: WalletData;
}

const TransactionsList: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate();

  const seasonStartDate = new Date("2025-09-01");
  const dailyPoints = calculateDailyPoints(seasonStartDate);

  return (
    <div className="min-h-screen bg-[#f2f2f7] p-5">
      {/* Header Cards */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white shadow-sm rounded-2xl p-4">
          <p className="text-sm text-gray-500">Card Balance</p>
          <p className="text-3xl font-semibold mt-1">{data.cardBalance}</p>
          <p className="text-xs text-gray-500 mt-1">{data.available} Available</p>
        </div>
        <div className="bg-white shadow-sm rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">No Payment Due</p>
            <p className="text-xs text-gray-500 mt-1">{data.paymentDue}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7f7fb]">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-black/70">
              <path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Daily Points */}
      <div className="bg-white shadow-sm rounded-2xl p-4 mb-6">
        <p className="text-sm text-gray-500">Daily Points</p>
        <p className="text-2xl font-semibold mt-1">{dailyPoints}</p>
      </div>

      {/* Transactions */}
      <h2 className="text-lg font-semibold mb-3">Latest Transactions</h2>
      <div className="bg-white shadow-sm rounded-2xl divide-y mb-10">
        {data.transactions.map((tx, index) => (
          <button
            key={index}
            onClick={() => navigate(`/transaction/${index}`, { state: tx })}
            className="flex items-center p-4 w-full text-left"
          >
            <div className="mr-3 flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 overflow-hidden">
              <img src={tx.icon} alt={tx.transactionName} className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <p className="text-[15px] font-medium">{tx.transactionName}</p>
                <p
                  className={`text-[15px] font-semibold ${
                    tx.type === "credit" ? "text-green-600" : "text-black"
                  }`}
                >
                  {tx.amount}
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                {tx.transactionDescription}
              </p>
              <div className="flex justify-between mt-0.5">
                <p className="text-xs text-gray-500">
                  {tx.authorizedUser ? `${tx.authorizedUser} — ${tx.date}` : tx.date}
                </p>
                {tx.isPending && (
                  <span className="text-[11px] px-2 py-0.5 bg-gray-100 rounded-lg text-gray-600">
                    Pending
                  </span>
                )}
              </div>
            </div>
            <ChevronRight className="ml-2 h-4 w-4 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default TransactionsList;
