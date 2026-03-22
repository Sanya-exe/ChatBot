// Starter prompts shown when chat is empty
const questions = [
  "How do I deal with stress and anxiety?",
  "What is the meaning of life?",
  "How do you handle people who are mean to you?",
  "I failed at something. What should I do?",
];

function SuggestedQuestions({ onSelect }) {
  return (
    <div className="flex flex-col items-center gap-6 py-8 px-4">
      {/* Hero section */}
      <div className="text-center">
        <div className="text-5xl mb-3">🏛️</div>
        <h1 className="text-2xl font-cinzel text-amber-400 tracking-widest uppercase">
          Meditations
        </h1>
        <p className="text-stone-400 text-sm mt-2">
          Seek wisdom from the last good emperor of Rome
        </p>
      </div>

      {/* Suggested question chips */}
      <div className="flex flex-col gap-2 w-full max-w-md">
        <p className="text-stone-500 text-xs text-center mb-1 uppercase tracking-wider">
          Ask the Emperor
        </p>
        {questions.map((q) => (
          <button
            key={q}
            onClick={() => onSelect(q)}
            className="text-left px-4 py-3 rounded-xl border border-stone-700 bg-stone-800/50 text-stone-300 text-sm hover:border-amber-700 hover:text-amber-200 hover:bg-stone-800 transition-all"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SuggestedQuestions;
