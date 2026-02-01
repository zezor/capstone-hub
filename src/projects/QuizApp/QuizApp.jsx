import { useEffect, useState } from "react";
import { getQuizQuestions } from "../../services/quizAPI";

export default function QuizApp() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    getQuizQuestions(5).then(setQuestions);
  }, []);

  if (!questions.length) return <p>Loading quiz...</p>;

  const current = questions[index];
  const answers = [...current.incorrect_answers, current.correct_answer].sort();

  const handleAnswer = (ans) => {
    if (ans === current.correct_answer) setScore(score + 1);
    setIndex(index + 1);
  };

  if (index >= questions.length) {
    return <h2 className="text-2xl font-bold">Final Score: {score}/{questions.length}</h2>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4" dangerouslySetInnerHTML={{ __html: current.question }} />
      {answers.map((ans, i) => (
        <button
          key={i}
          className="block w-full bg-gray-200 p-2 rounded mb-2"
          onClick={() => handleAnswer(ans)}
          dangerouslySetInnerHTML={{ __html: ans }}
        />
      ))}
    </div>
  );
}
