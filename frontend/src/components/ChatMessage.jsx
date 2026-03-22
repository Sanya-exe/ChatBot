// A single chat bubble — either user or bot
function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
          isUser
            ? "bg-stone-600 text-stone-200"
            : "bg-amber-800 text-amber-100"
        }`}
      >
        {isUser ? "You" : "☽"}
      </div>

      {/* Message bubble */}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-stone-700 text-stone-100 rounded-tr-sm"
            : "bg-stone-800 border border-amber-900/40 text-amber-50 rounded-tl-sm font-garamond"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}

export default ChatMessage;
