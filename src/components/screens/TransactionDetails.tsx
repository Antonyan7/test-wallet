import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {ArrowLeft, ArrowLeftCircle, ArrowLeftFromLineIcon, ArrowLeftIcon, ChevronLeft} from "lucide-react";

const TransactionDetails: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation() as any;
  const tx = state;

  if (!tx) return <div className="p-6 text-center">No transaction found</div>;

  return (
    <div className="min-h-screen bg-[#f2f2f7] flex flex-col items-center pt-10 px-5">
      <div className="flex w-full">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-500 text-lg "
        >
          <ChevronLeft />
        </button>
      </div>

      <p className="text-5xl font-semibold mb-2">{tx.amount}</p>
      <p className="text-gray-600">{tx.transactionName}</p>
      <p className="text-gray-500 text-sm mb-6">{tx.date}</p>

      <div className="bg-white rounded-2xl w-full max-w-md shadow-sm p-4 space-y-3">
        <div>
          <p className="font-semibold">Status: Approved</p>
          <p className="text-gray-500 text-sm">RBC Bank Debit Card</p>
        </div>
        <div className="border-t pt-3 flex justify-between items-center">
          <p className="font-medium">Total</p>
          <p className="font-semibold">{tx.amount}</p>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;
