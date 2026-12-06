import { Sparkles } from "lucide-react";

const AiThinking = () => {
  return (
    <div className="flex items-start gap-3 py-2 animate-in fade-in duration-300">
      {/* AI Avatar */}
      <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-[#FC6C26]/10 border border-[#FC6C26]/20 shrink-0">
        <Sparkles size={17} className="text-[#FC6C26] animate-pulse" />

        {/* Glow */}
        <div className="absolute inset-0 rounded-xl bg-[#FC6C26]/10 blur-md -z-10" />
      </div>

      {/* Thinking Content */}
      <div className="flex flex-col gap-2 pt-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">Provity</span>

          <span className="text-[10px] text-[#FC6C26] border border-[#FC6C26]/20 bg-[#FC6C26]/10 px-2 py-0.5 rounded-full">
            Thinking
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FC6C26] animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#FC6C26] animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#FC6C26] animate-bounce" />

          <span className="ml-2 text-xs text-white/40">
            Provity is thinking...
          </span>
        </div>
      </div>
    </div>
  );
};

export default AiThinking;
