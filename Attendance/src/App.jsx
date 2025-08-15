import { useState } from "react";

function App() {
  const [totalDay, setTotalDay] = useState("");
  const [presentDay, setPresentDay] = useState("");
  const [absentDay, setAbsentDay] = useState(null);
  const [aprox, setAprox] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const total = Number(totalDay);
    const present = Number(presentDay);

    const percentage = (present / total) * 100;
    setResult(percentage.toFixed(2));

    const absent = total - present;
    setAbsentDay(absent);

    if (percentage < 75) {
      const needed = Math.ceil((0.75 * total - present) / 0.25);
      setAprox(needed);
    } else {
      setAprox(0);
    }
  };

  return (
    <div className="min-h-screen bg-black text-black flex items-center justify-center">
      <div className="bg-purple-300 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Attendance Calculator
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="number"
            value={totalDay}
            onChange={(e) => setTotalDay(e.target.value)}
            placeholder="Total days"
            className="w-full p-3 rounded-lg bg-purple-800 text-black border border-gray-700 focus:outline-none focus:border-blue-500"
          />

          <input
            type="number"
            value={presentDay}
            onChange={(e) => setPresentDay(e.target.value)}
            placeholder="Total Present days"
            className="w-full p-3 rounded-lg bg-purple-800 text-black border border-gray-700 focus:outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full p-3 bg-pink-400 hover:bg-pink-500 rounded-lg font-semibold transition"
          >
            Calculate
          </button>
        </form>

        <div className="mt-6 space-y-2">
          {absentDay !== null && (
            <p className="text-black">Absent Days: {absentDay}</p>
          )}
          {aprox !== null && (
            <p className="text-black">
              Approx days needed for 75%: {aprox}
            </p>
          )}
          {result !== null && (
            <p className="text-black">Attendance %: {result}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
