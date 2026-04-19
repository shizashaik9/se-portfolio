import { useState } from "react";
import Quiz from "../components/Quiz";

export default function Unit1() {
  const [active, setActive] = useState(null);

  const steps = [
    {
      name: "Planning",
      desc: "This phase involves defining the project scope, objectives, and feasibility. It ensures that the project is viable and aligns with business goals.",
      output: "Project Charter, Feasibility Report",
      example:
        "Example: Deciding to build an Online Examination System and analyzing cost, time, and resources required.",
    },
    {
      name: "Design",
      desc: "In this phase, system architecture and design are created. It includes database design, UI/UX design, and system structure.",
      output: "Design Documents, UML Diagrams",
      example:
        "Example: Designing login page, database tables for students, and system architecture.",
    },
    {
      name: "Development",
      desc: "Actual coding of the software takes place. Developers write code based on the design documents.",
      output: "Source Code",
      example:
        "Example: Writing backend logic for login system and frontend UI using React.",
    },
    {
      name: "Testing",
      desc: "The system is tested to identify and fix bugs. Ensures software meets requirements and is error-free.",
      output: "Test Reports, Bug Logs",
      example:
        "Example: Testing whether login works correctly with valid and invalid inputs.",
    },
    {
      name: "Deployment",
      desc: "The final product is released to users and made available in a live environment.",
      output: "Live System",
      example:
        "Example: Hosting the exam system on a server so students can access it.",
    },
  ];

  const models = [
    {
      name: "Waterfall Model",
      desc: "A linear and sequential model where each phase must be completed before moving to the next.",
      pros: "Simple, easy to manage",
      cons: "Not flexible, difficult to handle changes",
      example:
        "Used in projects where requirements are fixed, like government systems.",
    },
    {
      name: "Agile Model",
      desc: "An iterative model where development happens in small cycles (sprints).",
      pros: "Flexible, customer feedback",
      cons: "Requires continuous involvement",
      example:
        "Used in startups and apps where requirements keep changing.",
    },
    {
      name: "Spiral Model",
      desc: "A risk-driven model combining iterative development with risk analysis.",
      pros: "Good for high-risk projects",
      cons: "Complex and costly",
      example:
        "Used in large systems like banking or defense.",
    },
    {
      name: "Incremental Model",
      desc: "System is developed and delivered in small increments.",
      pros: "Early delivery of features",
      cons: "Integration can be complex",
      example:
        "Used in apps where features are released step by step.",
    },
  ];

  const [activeModel, setActiveModel] = useState(null);

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-blue-900">
        Unit 1: Software Development Life Cycle (SDLC)
      </h1>

      {/* Intro */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">
          What is Software Engineering?
        </h2>
        <p className="text-gray-600">
          Software Engineering is a disciplined and systematic approach to
          designing, developing, testing, and maintaining software systems.
        </p>
      </div>

      {/* SDLC */}
      <div>
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          SDLC Phases (Click to Explore)
        </h2>

        <div className="flex flex-wrap gap-4">
          {steps.map((step) => (
            <div
              key={step.name}
              onClick={() => setActive(step)}
              className="bg-blue-100 p-4 rounded-xl cursor-pointer hover:scale-105 transition"
            >
              {step.name}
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
              <strong>Output:</strong> {active.output}
            </p>

            <p className="mt-2">
              <strong>Example:</strong> {active.example}
            </p>
          </div>
        )}
      </div>

      {/* Models */}
      <div>
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          Software Process Models
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {models.map((model) => (
            <div
              key={model.name}
              onClick={() => setActiveModel(model)}
              className="bg-green-100 p-4 rounded-xl cursor-pointer hover:scale-105 transition"
            >
              {model.name}
            </div>
          ))}
        </div>

        {activeModel && (
          <div className="bg-white p-6 rounded-xl shadow-lg mt-6 space-y-2 animate-fade-in">
            <h3 className="text-lg font-semibold text-blue-800">
              {activeModel.name}
            </h3>
            <p>{activeModel.desc}</p>

            <p>
              <strong>Advantages:</strong> {activeModel.pros}
            </p>

            <p>
              <strong>Disadvantages:</strong> {activeModel.cons}
            </p>

            <p>
              <strong>Example:</strong> {activeModel.example}
            </p>
          </div>
        )}
      </div>

      {/* Quiz */}
      <div>
        <h2 className="text-xl font-semibold text-blue-800 mb-4">
          Quick Quiz
        </h2>
        <Quiz />
      </div>
    </div>
  );
}