import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-teal-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg text-center">

        {/* ICON */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-5 rounded-full">
            <FaCheckCircle className="text-green-500 text-6xl" />
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Payment Successful 🎉
        </h1>

        {/* TEXT */}
        <p className="text-gray-500 text-lg leading-relaxed">
          Your payment has been completed successfully.
          The project is now active and visible to the expert.
        </p>

        {/* PAYMENT INFO */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mt-8 text-left">

          <div className="flex justify-between mb-3">
            <span className="text-gray-500">Status</span>
            <span className="font-semibold text-green-600">
              Paid
            </span>
          </div>

          <div className="flex justify-between mb-3">
            <span className="text-gray-500">Payment Method</span>
            <span className="font-semibold">
              Stripe
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Transaction</span>
            <span className="font-semibold">
              Successful
            </span>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex gap-4 mt-8">

          <Link
            to="/myposts"
            className="flex-1 bg-[#14b8a6] hover:bg-[#0f9f90] text-white py-3 rounded-xl font-semibold transition"
          >
            View Projects
          </Link>

          <Link
            to="/dashboard"
            className="flex-1 border border-gray-300 hover:bg-gray-100 py-3 rounded-xl font-semibold transition"
          >
            Go Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default PaymentSuccess;