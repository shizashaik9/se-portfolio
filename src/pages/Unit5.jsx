import { useState } from "react";

export default function Unit5() {
  const [risk, setRisk] = useState("");
  const [step, setStep] = useState(0);

  const getSolution = () => {
    if (risk === "budget")
      return "Reduce cost, monitor expenses, optimize resources.";
    if (risk === "delay")
      return "Improve scheduling, track progress regularly.";
    if (risk === "technical")
      return "Use better tools and skilled developers.";
    return "";
  };

  const maintenanceSteps = [
    "Corrective – Fix errors after deployment",
    "Adaptive – Modify system for environment changes",
    "Perfective – Improve performance/features",
    "Preventive – Avoid future issues",
  ];

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-blue-900">
        Unit 5: Project Management
      </h1>

      {/* INTRO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">
          What is Project Management?
        </h2>
        <p className="text-gray-600">
          Project Management involves planning, organizing, and controlling
          resources to achieve specific project goals within constraints like
          time, cost, and quality.
        </p>
      </div>

      {/* RISK MANAGEMENT */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Risk Management
        </h2>

        <p className="text-gray-600 mb-2">
          Risk management identifies potential problems and plans how to reduce
          their impact.
        </p>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Risk Identification</li>
          <li>Risk Analysis</li>
          <li>Risk Mitigation</li>
        </ul>
      </div>

      {/* RISK INTERACTIVE */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Risk Analyzer (Interactive)
        </h2>

        <select
          className="border p-2 w-full rounded"
          onChange={(e) => setRisk(e.target.value)}
        >
          <option>Select Risk</option>
          <option value="budget">Budget Overrun</option>
          <option value="delay">Schedule Delay</option>
          <option value="technical">Technical Failure</option>
        </select>

        {risk && (
          <p className="mt-3 text-green-600 font-medium">
            Solution: {getSolution()}
          </p>
        )}
      </div>

      {/* RMMM */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          RMMM Plan
        </h2>

        <p className="text-gray-600">
          RMMM stands for Risk Mitigation, Monitoring, and Management.
        </p>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Mitigation – Reduce risk impact</li>
          <li>Monitoring – Track risks continuously</li>
          <li>Management – Handle risks effectively</li>
        </ul>

        <p className="mt-3 text-gray-600">
          Example: If risk is delay, mitigation is better scheduling,
          monitoring is tracking deadlines, and management is taking corrective actions.
        </p>
      </div>

      {/* MAINTENANCE */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          Software Maintenance (Interactive)
        </h2>

        <div className="space-y-2">
          {maintenanceSteps.map((stepText, i) => (
            <div
              key={i}
              className={`p-3 rounded ${
                i === step ? "bg-blue-400 text-white" : "bg-blue-100"
              }`}
            >
              {stepText}
            </div>
          ))}
        </div>

        <button
          onClick={() => setStep((step + 1) % maintenanceSteps.length)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Next Type
        </button>
      </div>
    </div>
  );
}