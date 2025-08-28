"use client";

import React, { useState } from "react";

const Page = () => {
  const initialFormData = {
    gender: "",
    age: "",
    maritalStatus: "",
    dependents: "",
    education: "",
    employmentStatus: "",
    occupationType: "",
    residentialStatus: "",
    cityTown: "",
    annualIncome: "",
    monthlyExpenses: "",
    creditScore: "",
    existingLoans: "",
    totalExistingLoanAmount: "",
    outstandingDebt: "",
    loanHistory: "",
    loanAmountRequested: "",
    loanTerm: "",
    loanPurpose: "",
    interestRate: "",
    loanType: "",
    coApplicant: "",
    transactionFrequency: "",
    defaultRisk: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [predictionResult, setPredictionResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setPredictionResult(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPredictionResult(null);

    try {
      const defaultRisk = parseFloat(formData.defaultRisk) || 0;

      if (defaultRisk < 0 || defaultRisk > 1) {
        throw new Error("Default risk must be between 0.0 and 1.0");
      }

      const loanHistory = formData.loanHistory === "Good" ? 1 : 0;

      const transactionFrequency =
        parseFloat(formData.transactionFrequency) || 0;

      const payload = {
        ...formData,
        age: Number(formData.age),
        dependents: Number(formData.dependents),
        annualIncome: Number(formData.annualIncome),
        monthlyExpenses: Number(formData.monthlyExpenses),
        creditScore: Number(formData.creditScore),
        existingLoans: Number(formData.existingLoans),
        totalExistingLoanAmount: Number(formData.totalExistingLoanAmount),
        outstandingDebt: Number(formData.outstandingDebt),
        loanAmountRequested: Number(formData.loanAmountRequested),
        loanTerm: Number(formData.loanTerm),
        interestRate: Number(formData.interestRate),
        loanHistory,
        defaultRisk,
        coApplicant: formData.coApplicant === "Yes" ? 1 : 0,
        transactionFrequency,
      };

      // Backend
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:5000";
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setPredictionResult(data.loanApprovalStatus);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unexpected error occurred";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-auto flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-7xl w-full p-6 bg-gray-50 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Loan Approval Predicter
          <p className="text-sm font-meidum">
            (It predicts whether an applicant&apos;s profile is relevant to be
            granted for loan or not)
          </p>
        </h1>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Gender, Age, City/Town */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="gender"
                className="block mb-2 font-semibold text-gray-700"
              >
                Gender <span className="text-red-600">*</span>
              </label>
              <select
                id="gender"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="age"
                className="block mb-2 font-semibold text-gray-700"
              >
                Age <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="age"
                required
                placeholder="Enter Age"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.age}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="cityTown"
                className="block mb-2 font-semibold text-gray-700"
              >
                City/Town <span className="text-red-600">*</span>
              </label>
              <select
                id="cityTown"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.cityTown}
                onChange={handleChange}
              >
                <option value="">Select City/Town</option>
                <option>Rural</option>
                <option>Suburban</option>
                <option>Urban</option>
              </select>
            </div>
          </div>

          {/* Marital Status, Dependents, Education */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="maritalStatus"
                className="block mb-2 font-semibold text-gray-700"
              >
                Marital Status <span className="text-red-600">*</span>
              </label>
              <select
                id="maritalStatus"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.maritalStatus}
                onChange={handleChange}
              >
                <option value="">Select Marital Status</option>
                <option>Single</option>
                <option>Married</option>
                <option>Divorced</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="dependents"
                className="block mb-2 font-semibold text-gray-700"
              >
                Dependents <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="dependents"
                required
                placeholder="Number of Dependents"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.dependents}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="education"
                className="block mb-2 font-semibold text-gray-700"
              >
                Education <span className="text-red-600">*</span>
              </label>
              <select
                id="education"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.education}
                onChange={handleChange}
              >
                <option value="">Select Education</option>
                <option>High School</option>
                <option>Graduate</option>
                <option>Postgraduate</option>
              </select>
            </div>
          </div>

          {/* Employment Status, Occupation Type, Residential Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="employmentStatus"
                className="block mb-2 font-semibold text-gray-700"
              >
                Employment Status <span className="text-red-600">*</span>
              </label>
              <select
                id="employmentStatus"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.employmentStatus}
                onChange={handleChange}
              >
                <option value="">Select Employment Status</option>
                <option>Unemployed</option>
                <option>Employed</option>
                <option>Self-Employed</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="occupationType"
                className="block mb-2 font-semibold text-gray-700"
              >
                Occupation Type <span className="text-red-600">*</span>
              </label>
              <select
                id="occupationType"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.occupationType}
                onChange={handleChange}
              >
                <option value="">Select Occupation Type</option>
                <option>Business</option>
                <option>Freelancer</option>
                <option>Professional</option>
                <option>Salaried</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="residentialStatus"
                className="block mb-2 font-semibold text-gray-700"
              >
                Residential Status <span className="text-red-600">*</span>
              </label>
              <select
                id="residentialStatus"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.residentialStatus}
                onChange={handleChange}
              >
                <option value="">Select Residential Status</option>
                <option>Rent</option>
                <option>Own</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Annual Income, Monthly Expenses, Credit Score */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="annualIncome"
                className="block mb-2 font-semibold text-gray-700"
              >
                Annual Income (₹) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="annualIncome"
                required
                placeholder="Annual Income"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.annualIncome}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="monthlyExpenses"
                className="block mb-2 font-semibold text-gray-700"
              >
                Monthly Expenses (₹) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="monthlyExpenses"
                required
                placeholder="Monthly Expenses"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.monthlyExpenses}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="creditScore"
                className="block mb-2 font-semibold text-gray-700"
              >
                Credit Score <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="creditScore"
                required
                placeholder="Credit Score"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.creditScore}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Existing Loans, Total Existing Loan Amount, Outstanding Debt */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="existingLoans"
                className="block mb-2 font-semibold text-gray-700"
              >
                Existing Loans <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="existingLoans"
                required
                placeholder="Existing Loans"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.existingLoans}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="totalExistingLoanAmount"
                className="block mb-2 font-semibold text-gray-700"
              >
                Total Existing Loan Amount (₹){" "}
                <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="totalExistingLoanAmount"
                required
                placeholder="Total Existing Loan Amount"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.totalExistingLoanAmount}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="outstandingDebt"
                className="block mb-2 font-semibold text-gray-700"
              >
                Outstanding Debt (₹) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="outstandingDebt"
                required
                placeholder="Outstanding Debt"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.outstandingDebt}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Loan History, Loan Amount Requested, Loan Term */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="loanHistory"
                className="block mb-2 font-semibold text-gray-700"
              >
                Loan History <span className="text-red-600">*</span>
              </label>
              <select
                id="loanHistory"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.loanHistory}
                onChange={handleChange}
              >
                <option value="">Select Loan History</option>
                <option>Good</option>
                <option>Bad</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="loanAmountRequested"
                className="block mb-2 font-semibold text-gray-700"
              >
                Loan Amount Requested (₹){" "}
                <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="loanAmountRequested"
                required
                placeholder="Loan Amount Requested"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.loanAmountRequested}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="loanTerm"
                className="block mb-2 font-semibold text-gray-700"
              >
                Loan Term (Months) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="loanTerm"
                required
                placeholder="Loan Term"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.loanTerm}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Loan Purpose, Interest Rate, Loan Type */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="loanPurpose"
                className="block mb-2 font-semibold text-gray-700"
              >
                Loan Purpose <span className="text-red-600">*</span>
              </label>
              <select
                id="loanPurpose"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.loanPurpose}
                onChange={handleChange}
              >
                <option value="">Select Loan Purpose</option>
                <option>Education</option>
                <option>Home</option>
                <option>Personal</option>
                <option>Vehicle</option>
                <option>Business</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="interestRate"
                className="block mb-2 font-semibold text-gray-700"
              >
                Interest Rate (%) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="interestRate"
                required
                placeholder="Interest Rate"
                step="0.01"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.interestRate}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="loanType"
                className="block mb-2 font-semibold text-gray-700"
              >
                Loan Type <span className="text-red-600">*</span>
              </label>
              <select
                id="loanType"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.loanType}
                onChange={handleChange}
              >
                <option value="">Select Loan Type</option>
                <option>Unsecured</option>
                <option>Secured</option>
              </select>
            </div>
          </div>

          {/* Co-Applicant, Transaction Frequency, Default Risk */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="coApplicant"
                className="block mb-2 font-semibold text-gray-700"
              >
                Co-Applicant <span className="text-red-600">*</span>
              </label>
              <select
                id="coApplicant"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.coApplicant}
                onChange={handleChange}
              >
                <option value="">Select Co-Applicant</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="transactionFrequency"
                className="block mb-2 font-semibold text-gray-700"
              >
                Transaction Frequency <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                required
                id="transactionFrequency"
                placeholder="Transaction Frequency"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.transactionFrequency}
                onChange={handleChange}
              />
            </div>
            <div>
              <label
                htmlFor="defaultRisk"
                className="block mb-2 font-semibold text-gray-700"
              >
                Default Risk (0.0 - 1.0) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="defaultRisk"
                required
                placeholder="Enter value between 0.0 and 1.0"
                min="0"
                max="1"
                step="0.01"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.defaultRisk}
                onChange={handleChange}
              />
              <p className="text-sm text-gray-600 mt-1">
                Enter as decimal (e.g., 0.2 for 20% risk)
              </p>
            </div>
          </div>

          {/* Submit and Reset Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="submit"
              disabled={loading}
              className={`py-3 text-white font-semibold rounded-md transition-colors ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className={`py-3 font-semibold rounded-md border-2 transition-colors ${
                loading
                  ? "bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed"
                  : "bg-white border-gray-400 text-gray-700 hover:bg-gray-50 hover:border-gray-500"
              }`}
            >
              Reset Form
            </button>
          </div>

          {/* Display Error and Prediction */}
          {error && <p className="mt-4 text-red-600 text-center">{error}</p>}
          {predictionResult && (
            <p className="mt-6 text-center text-xl font-bold text-green-700">
              Prediction: {predictionResult}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Page;
