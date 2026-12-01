import { Sparkles } from 'lucide-react'

const AiMessageArea = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 overflow-y-auto no-scrollbar">
            {/* Hero Icon */}
            <div className="relative mb-7">
              <div className="absolute inset-0 bg-[var(--primary-color)]/20 blur-3xl rounded-full" />

              <div className="relative w-20 h-20 rounded-[25px] border border-[var(--primary-color)]/30 bg-[var(--primary-color)]/10 flex items-center justify-center">
                <Sparkles size={35} className="text-[var(--primary-color)]" />
              </div>
            </div>

            {/* Heading */}
            <div className="text-center max-w-xl">
              <p className="text-[var(--primary-color)] text-xs font-semibold tracking-[3px] uppercase mb-4">
                Your Personal AI Agent
              </p>

              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
                What can I do
                <span className="text-[var(--primary-color)]"> for you?</span>
              </h2>

              <p className="text-sm md:text-base text-white/45 mt-5 leading-7">
                Give me a task. I'll research, organize, manage and execute
                things for you. Just tell me what you need.
              </p>
            </div>
          </div>
  )
}

export default AiMessageArea
