import { useState } from "react";

export default function Unit2() {
  const [loc, setLoc] = useState("");
  const [effort, setEffort] = useState("");

  // COCOMO calculation
  const calculateEffort = () => {
    const value = parseFloat(loc);
    if (!value) return;

    const effortValue = 2.4 * Math.pow(value, 1.05);
    setEffort(effortValue.toFixed(2));
  };

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-blue-900">
        Unit 2: Requirements Engineering
      </h1>

      {/* INTRO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">
          What is Requirements Engineering?
        </h2>
        <p className="text-gray-600">
          Requirements Engineering is the process of gathering, analyzing,
          documenting, and managing user requirements for a software system.
        </p>
      </div>

      {/* TYPES */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Types of Requirements
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-600">
          <li>
            <strong>Functional Requirements:</strong> Define what the system should do.
            <br />
            Example: "User should be able to login and submit exam."
          </li>

          <li>
            <strong>Non-Functional Requirements:</strong> Define system quality attributes.
            <br />
            Example: "System should respond within 2 seconds."
          </li>
        </ul>
      </div>

      {/* SRS */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Software Requirement Specification (SRS)
        </h2>

        <p className="text-gray-600 mb-2">
          SRS is a formal document that describes all requirements of the system.
        </p>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Introduction (Purpose, Scope)</li>
          <li>Functional Requirements</li>
          <li>Non-Functional Requirements</li>
          <li>Interface Requirements</li>
        </ul>

        <p className="mt-3 text-gray-600">
          <strong>Example:</strong> In an Online Exam System, SRS includes login,
          exam interface, timer, and result generation.
        </p>
      </div>

      {/* REQUIREMENT PROCESS */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Requirements Engineering Process
        </h2>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Feasibility Study</li>
          <li>Requirement Elicitation</li>
          <li>Requirement Analysis</li>
          <li>Requirement Validation</li>
          <li>Requirement Management</li>
        </ul>
      </div>

      {/* FEASIBILITY */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Feasibility Study
        </h2>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Technical Feasibility – Can we build it?</li>
          <li>Economic Feasibility – Is it cost-effective?</li>
          <li>Operational Feasibility – Will users accept it?</li>
        </ul>
      </div>

      {/* COCOMO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          COCOMO Estimation (Interactive)
        </h2>

        <p className="text-gray-600 mb-2">
          COCOMO (Constructive Cost Model) estimates development effort based on LOC.
        </p>

        <input
          type="number"
          placeholder="Enter LOC"
          className="border p-2 w-full mb-3 rounded"
          value={loc}
          onChange={(e) => setLoc(e.target.value)}
        />

        <button
          onClick={calculateEffort}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Calculate Effort
        </button>

        {effort && (
          <p className="mt-3 font-medium">
            Effort: {effort} Person-Months
          </p>
        )}

        <p className="mt-2 text-gray-600">
          Formula: Effort = 2.4 × (LOC)^1.05
        </p>
      </div>
    </div>
  );
}