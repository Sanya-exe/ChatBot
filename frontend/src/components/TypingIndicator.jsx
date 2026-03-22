// Animated 3-dot loader — shows while waiting for bot reply
function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      {/* Bot avatar */}
      <div className="w-8 h-8 rounded-full bg-amber-800 text-amber-100 flex items-center justify-center text-sm flex-shrink-0">
        ☽
      </div>

      {/* Dots */}
      <div className="bg-stone-800 border border-amber-900/40 px-4 py-3 rounded-2xl rounded-tl-sm">
        <div className="flex gap-1 items-center h-4">
          <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;
