import { useEffect, useState } from "react";
import { getExercises } from "../../services/fitnessAPI";

export default function FitnessTracker() {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    getExercises().then(setExercises);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Fitness Tracker</h1>

      {exercises.map((ex) => (
        <div key={ex.id} className="bg-white p-3 rounded shadow mb-2">
          <p className="font-bold">{ex.name}</p>
          <p className="text-sm" dangerouslySetInnerHTML={{ __html: ex.description }} />
        </div>
      ))}
    </div>
  );
}
