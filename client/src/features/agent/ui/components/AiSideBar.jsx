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

        {/* Search History */}
        <div className="px-3 pb-3">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
            <Search size={15} className="text-white/35" />

            <input
              placeholder="Search conversations..."
              className="w-full bg-transparent outline-none text-xs text-white placeholder:text-white/30"
            />
          </div>
        </div>

        {/* History */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 no-scrollbar">
          {/* Today */}
          <div className="mb-6">
            <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-white/30">
              Today
            </p>

            <div className="space-y-1">
              <div className="group flex items-center gap-2 px-3 py-3 rounded-lg cursor-pointer bg-[var(--primary-color)]/10 border border-[var(--primary-color)]/20">
                <MessageSquare
                  size={15}
                  className="shrink-0 text-[var(--primary-color)]"
                />

                <span className="flex-1 text-xs text-white/80 truncate">
                  Find potential web development clients
                </span>

                <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-white/40 hover:text-red-400 transition">
                  <Trash2 size={13} />
                </button>
              </div>

              <div className="group flex items-center gap-2 px-3 py-3 rounded-lg cursor-pointer hover:bg-white/[0.05] border border-transparent">
                <MessageSquare size={15} className="shrink-0 text-white/35" />

                <span className="flex-1 text-xs text-white/70 truncate">
                  Research AI automation companies
                </span>

                <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-white/40 hover:text-red-400 transition">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Yesterday */}
          <div className="mb-6">
            <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-white/30">
              Yesterday
            </p>

            <div className="space-y-1">
              <div className="group flex items-center gap-2 px-3 py-3 rounded-lg cursor-pointer hover:bg-white/[0.05] border border-transparent">
                <MessageSquare size={15} className="shrink-0 text-white/35" />

                <span className="flex-1 text-xs text-white/70 truncate">
                  Organize my client database
                </span>

                <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-white/40 hover:text-red-400 transition">
                  <Trash2 size={13} />
                </button>
              </div>

              <div className="group flex items-center gap-2 px-3 py-3 rounded-lg cursor-pointer hover:bg-white/[0.05] border border-transparent">
                <MessageSquare size={15} className="shrink-0 text-white/35" />

                <span className="flex-1 text-xs text-white/70 truncate">
                  Find SaaS startup leads
                </span>

                <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-white/40 hover:text-red-400 transition">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Previous 7 Days */}
          <div className="mb-6">
            <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-white/30">
              Previous 7 Days
            </p>

            <div className="space-y-1">
              <div className="group flex items-center gap-2 px-3 py-3 rounded-lg cursor-pointer hover:bg-white/[0.05] border border-transparent">
                <MessageSquare size={15} className="shrink-0 text-white/35" />

                <span className="flex-1 text-xs text-white/70 truncate">
                  Update client spreadsheet
                </span>

                <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-white/40 hover:text-red-400 transition">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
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
  )
}

export default AiSideBar
