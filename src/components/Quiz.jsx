import { useState } from "react";

export default function Quiz() {
  const [ans, setAns] = useState("");
  const [res, setRes] = useState("");

  const check = () => {
    setRes(ans === "Agile" ? "Correct!" : "Wrong!");
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="mb-3 font-semibold">
        Which model is iterative?
      </h2>

      {["Waterfall", "Agile", "V-Model"].map((o) => (
        <div key={o}>
          <input type="radio" name="q" onChange={() => setAns(o)} /> {o}
        </div>
      ))}

      <button
        onClick={check}
        className="mt-3 bg-purple-500 text-white px-4 py-2 rounded"
      >
        Submit
      </button>

      {res && <p className="mt-3">{res}</p>}
    </div>
  );
}