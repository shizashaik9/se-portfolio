import { useState } from "react";

export default function Unit3() {
  const [active, setActive] = useState(null);
  const [step, setStep] = useState(0);

  const diagrams = [
    {
      name: "Class Diagram",
      desc: "Represents the structure of the system including classes, attributes, methods, and relationships.",
      example:
        "Example: Student class with attributes like name, ID and methods like login().",
    },
    {
      name: "Use Case Diagram",
      desc: "Shows interaction between users (actors) and the system.",
      example:
        "Example: Student → Login → Take Exam → View Result.",
    },
    {
      name: "Sequence Diagram",
      desc: "Shows how objects interact in a sequence over time.",
      example:
        "Example: User → Login Request → Server → Database → Response.",
    },
    {
      name: "Activity Diagram",
      desc: "Represents workflow of the system (like flowchart).",
      example:
        "Example: Start → Login → Validate → Show Dashboard.",
    },
    {
      name: "State Diagram",
      desc: "Shows different states of an object and transitions.",
      example:
        "Example: Order → Placed → Shipped → Delivered.",
    },
    {
      name: "Component Diagram",
      desc: "Shows different modules/components of the system.",
      example:
        "Example: Frontend, Backend, Database modules.",
    },
    {
      name: "Deployment Diagram",
      desc: "Represents physical deployment of system on hardware.",
      example:
        "Example: Client → Server → Database.",
    },
    {
      name: "Object Diagram",
      desc: "Snapshot of system at a particular moment.",
      example:
        "Example: Student1 object with actual values.",
    },
    {
      name: "Communication Diagram",
      desc: "Shows interaction between objects with message flow.",
      example:
        "Example: Objects exchanging messages with numbering.",
    },
  ];

  const sequenceSteps = [
    "User enters login details",
    "System sends request to server",
    "Server checks database",
    "Server returns response",
    "User sees dashboard",
  ];

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-blue-900">
        Unit 3: Software Design & UML
      </h1>

      {/* DESIGN INTRO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">
          What is Software Design?
        </h2>
        <p className="text-gray-600">
          Software design is the process of transforming requirements into a
          structured solution by defining architecture, components, and data flow.
        </p>
      </div>

      {/* DESIGN PRINCIPLES */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">
          Design Principles
        </h2>

        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Modularity – Divide system into smaller modules</li>
          <li>Abstraction – Hide unnecessary details</li>
          <li>Encapsulation – Protect data within classes</li>
          <li>Low Coupling – Reduce dependency between modules</li>
        </ul>
      </div>

      {/* UML */}
      <div>
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          UML Diagrams (Click to Explore)
        </h2>

        <div className="grid grid-cols-3 gap-4">
          {diagrams.map((d) => (
            <div
              key={d.name}
              onClick={() => setActive(d)}
              className="bg-blue-100 p-4 rounded-xl cursor-pointer hover:scale-105 transition"
            >
              {d.name}
            </div>
          ))}
        </div>

        {active && (
          <div className="bg-white p-6 rounded-xl shadow-lg mt-6 animate-fade-in">
            <h3 className="text-lg font-semibold text-blue-800">
              {active.name}
            </h3>
            <p className="text-gray-600 mt-2">{active.desc}</p>

            <p className="mt-3">
              <strong>Example:</strong> {active.example}
            </p>
          </div>
        )}
      </div>

      {/* SEQUENCE ANIMATION */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          Sequence Flow (Interactive)
        </h2>

        <div className="space-y-2">
          {sequenceSteps.map((s, i) => (
            <div
              key={i}
              className={`p-3 rounded ${
                i === step ? "bg-blue-400 text-white" : "bg-blue-100"
              }`}
            >
              {s}
            </div>
          ))}
        </div>

        <button
          onClick={() => setStep((step + 1) % sequenceSteps.length)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}