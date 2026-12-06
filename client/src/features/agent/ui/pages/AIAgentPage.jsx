import { Send, Activity, Paperclip, Mic, PanelLeftOpen } from "lucide-react";
import AiSideBar from "../components/AiSideBar";
import AiMessageArea from "../components/AiMessageArea";
import BackBtn from "../../../provity/ui/components/BackBtn";
import { useChatHook } from "../../hooks/chatHook";
import { useEffect } from "react";
import { useSelector } from "react-redux";
const AIAgentPage = () => {
  const { accessToken } = useSelector((state) => state.auth);

  const { handleAllConversation, handleUserMessage, handleUserMessageSend } =
    useChatHook();

  useEffect(() => {
    if (!accessToken) return;
    handleAllConversation(accessToken);
  }, [accessToken]);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleUserMessageSend();
        }
      }}
      className="w-full h-screen overflow-hidden bg-[var(--main-bg)] text-[var(--text-color)] flex"
    >
      {/* SIDEBAR */}
      <AiSideBar />

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 h-full flex flex-col">
        {/* Header */}
        <header className="h-[72px] border-b border-white/10 flex items-center justify-between px-5 md:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button className="hidden p-2 rounded-lg hover:bg-white/5 text-white/60">
              <PanelLeftOpen size={19} />
            </button>

            <div>
              <h1 className="font-semibold text-[15px]">AI Agent</h1>

              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] text-white/40">
                  Ready to assist
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-5 items-center">
            <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-xs text-white/60 hover:bg-white/5 transition">
              <Activity size={15} />
              Agent Activity
            </button>
            <BackBtn />
          </div>
        </header>

        {/* Chat Workspace */}
        <main className="flex-1 min-h-0 flex flex-col max-w-6xl w-full mx-auto px-4 md:px-8 ">
          {/* Welcome Screen */}
          <AiMessageArea />

          {/* Input Area */}
          <div className="sticky bottom-0 w-full pb-6 pt-4 bg-[var(--main-bg)]">
            <div className="max-w-3xl mx-auto">
              <div className="border border-white/15 rounded-2xl bg-[var(--main-bg-2)]/70 focus-within:border-[var(--primary-color)]/60 transition-all shadow-2xl">
                <textarea
                  onInput={(e) => handleUserMessage(e)}
                  placeholder="Assign a task to your agent..."
                  rows={2}
                  className="w-full resize-none bg-transparent outline-none border-none px-5 pt-5 pb-3 text-sm text-white placeholder:text-white/30"
                />

                <div className="flex items-center justify-between px-4 pb-3">
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition">
                      <Paperclip size={17} />
                    </button>

                    <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition">
                      <Mic size={17} />
                    </button>

                    <span className="hidden sm:block text-[10px] text-white/25 ml-1">
                      Shift + Enter for new line
                    </span>
                  </div>

                  <button
                    onClick={() => handleUserMessageSend()}
                    className="w-10 h-10 rounded-xl bg-[var(--primary-color)] text-white flex items-center justify-center hover:bg-[var(--primary-color2)] transition"
                  >
                    <Send size={17} />
                  </button>
                </div>
              </div>

              <p className="text-center text-[10px] text-white/25 mt-3">
                Provity Agent can make mistakes. Review important actions before
                execution.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AIAgentPage;
