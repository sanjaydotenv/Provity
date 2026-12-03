import AiHelloMsg from "./AiHelloMsg";
import { useSelector } from "react-redux";

const AiMessageArea = () => {
  const { messages } = useSelector((state) => state.chat);

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 overflow-y-auto no-scrollbar">
      {messages?.length ? (
        <div className="h-full w-full flex flex-col gap-6 p-5 overflow-y-auto no-scrollbar">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex w-full ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-7 ${
                  msg.role === "user"
                    ? "bg-[#FC6C26] text-white rounded-br-sm"
                    : "bg-[#1F1D1D] text-gray-200 border border-white/[0.06] rounded-bl-sm"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">
                  {msg.content || (
                    <span className="animate-pulse text-gray-500">
                      Thinking...
                    </span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <AiHelloMsg />
      )}
    </div>
  );
};

export default AiMessageArea;
