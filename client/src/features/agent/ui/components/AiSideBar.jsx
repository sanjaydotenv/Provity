import {
  Bot,
  Plus,
  PanelLeftClose,
  MessageSquare,
  Search,
  Trash2,
  MoreHorizontal,
} from "lucide-react";
const AiSideBar = () => {
  return (
    <aside className="w-[270px] shrink-0 h-full border-r border-white/10 bg-[#0a0a0a] flex flex-col">
      {/* Sidebar Header */}
      <div className="h-[72px] px-4 flex items-center justify-between border-b border-white/[0.07] shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[var(--primary-color)]/15 flex items-center justify-center">
            <Bot size={20} className="text-[var(--primary-color)]" />
          </div>

          <span className="font-semibold text-sm tracking-wide">
            Provity<span className="text-[var(--primary-color)]"> AI</span>
          </span>
        </div>

        <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5">
          <PanelLeftClose size={18} />
        </button>
      </div>

      {/* New Chat */}
      <div className="p-3">
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[var(--primary-color)] text-white text-sm font-medium hover:bg-[var(--primary-color2)] transition">
          <Plus size={17} />
          New Chat
        </button>
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 no-scrollbar">
   

      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-white/[0.07]">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/[0.04] transition cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-[var(--primary-color)]/15 flex items-center justify-center text-[var(--primary-color)] text-xs font-semibold">
            P
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium">Provity Agent</p>
            <p className="text-[10px] text-white/35">Personal Workspace</p>
          </div>

          <MoreHorizontal size={18} className="text-white/40" />
        </div>
      </div>
    </aside>
  );
};

export default AiSideBar;
