import { useState, useRef, useEffect } from "react";
import ChatMessage from "./components/ChatMessage";
import TypingIndicator from "./components/TypingIndicator";
import SuggestedQuestions from "./components/SuggestedQuestions";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

function App() {
  const [messages, setMessages] = useState([]); // [{role: "user"/"bot", content: "..."}]
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(text) {
    const userMessage = text || input.trim();
    if (!userMessage || isLoading) return;

    setInput("");
    setError(null);

    // Add user message to chat
    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error("Server error");

      const data = await response.json();

      // Add bot reply to chat
      setMessages([...newMessages, { role: "bot", content: data.reply }]);
    } catch (err) {
      setError("Even emperors face adversity. Something went wrong — try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-stone-800 px-4 py-3 flex items-center gap-3 bg-stone-900">
        <span className="text-xl">🏛️</span>
        <div>
          <h1 className="text-amber-400 font-cinzel tracking-widest text-sm uppercase">
            Meditations
          </h1>
          <p className="text-stone-500 text-xs">Marcus Aurelius · Roman Emperor</p>
        </div>
      </header>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4 max-w-2xl w-full mx-auto">
        {/* Empty state: show hero + suggested questions */}
        {messages.length === 0 && !isLoading && (
          <SuggestedQuestions onSelect={(q) => sendMessage(q)} />
        )}

        {/* Messages */}
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}

        {/* Loading indicator */}
        {isLoading && <TypingIndicator />}

        {/* Error state */}
        {error && (
          <div className="text-center text-red-400 text-sm bg-red-950/30 border border-red-900/50 rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        {/* Invisible div to scroll to */}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="border-t border-stone-800 bg-stone-900 px-4 py-3">
        <div className="max-w-2xl mx-auto flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask the Emperor..."
            disabled={isLoading}
            className="flex-1 bg-stone-800 text-stone-100 placeholder-stone-500 rounded-xl px-4 py-2.5 text-sm outline-none border border-stone-700 focus:border-amber-700 transition-colors disabled:opacity-50"
          />
          <button
            onClick={() => sendMessage()}
            disabled={isLoading || !input.trim()}
            className="bg-amber-700 hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
