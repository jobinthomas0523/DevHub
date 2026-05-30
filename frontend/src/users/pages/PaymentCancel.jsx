import React from "react";
import { Link } from "react-router-dom";
import { FaTimesCircle } from "react-icons/fa";

function PaymentCancel() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 via-white to-pink-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg text-center">

        {/* ICON */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-5 rounded-full">
            <FaTimesCircle className="text-red-500 text-6xl" />
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Payment Failed ❌
        </h1>

        {/* TEXT */}
        <p className="text-gray-500 text-lg leading-relaxed">
          Your payment was cancelled or failed.
          Please try again to continue the project.
        </p>

        {/* ERROR BOX */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mt-8 text-left">

          <div className="flex justify-between mb-3">
            <span className="text-gray-500">Status</span>
            <span className="font-semibold text-red-600">
              Failed
            </span>
          </div>

          <div className="flex justify-between mb-3">
            <span className="text-gray-500">Reason</span>
            <span className="font-semibold">
              Payment Cancelled
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Action</span>
            <span className="font-semibold">
              Retry Payment
            </span>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex gap-4 mt-8">

          <Link
            to="/myposts"
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Retry Payment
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

export default PaymentCancel;