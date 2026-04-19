import { useState } from "react";

export default function Unit4() {
  const [scenario, setScenario] = useState("");
  const [step, setStep] = useState(0);

  const getAnswer = () => {
    if (scenario === "logic") return "White-box Testing";
    if (scenario === "function") return "Black-box Testing";
    return "";
  };

  const flow = [
    "Unit Testing – Test individual components",
    "Integration Testing – Combine modules",
    "System Testing – Test entire system",
    "Validation Testing – Check user requirements",
  ];

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-blue-900">
        Unit 4: Software Testing
      </h1>

      {/* INTRO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">
          What is Software Testing?
        </h2>
        <p className="text-gray-600">
          Software testing is the process of evaluating a system to ensure it
          meets requirements and is free from defects.
        </p>
      </div>

      {/* TYPES */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Testing Types
        </h2>

        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>
            <strong>White-box Testing:</strong> Tests internal logic and code
            structure.
            <br />
            Example: Checking loops, conditions, and code paths.
          </li>

          <li>
            <strong>Black-box Testing:</strong> Tests functionality without
            knowing internal code.
            <br />
            Example: Checking login with valid/invalid inputs.
          </li>
        </ul>
      </div>

      {/* SCENARIO INTERACTION */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Scenario-Based Testing (Interactive)
        </h2>

        <select
          className="border p-2 w-full rounded"
          onChange={(e) => setScenario(e.target.value)}
        >
          <option>Select Scenario</option>
          <option value="logic">Test internal code logic</option>
          <option value="function">Test user functionality</option>
        </select>

        {scenario && (
          <p className="mt-3 text-green-600 font-medium">
            Suggested: {getAnswer()}
          </p>
        )}
      </div>

      {/* TESTING LEVELS */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Testing Levels
        </h2>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Unit Testing – Individual module testing</li>
          <li>Integration Testing – Combine modules</li>
          <li>System Testing – Entire system testing</li>
          <li>Validation Testing – Meets user requirements</li>
        </ul>
      </div>

      {/* FLOW ANIMATION */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          Testing Process Flow (Interactive)
        </h2>

        <div className="space-y-2">
          {flow.map((f, i) => (
            <div
              key={i}
              className={`p-3 rounded ${
                i === step ? "bg-blue-400 text-white" : "bg-blue-100"
              }`}
            >
              {f}
            </div>
          ))}
        </div>

        <button
          onClick={() => setStep((step + 1) % flow.length)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}