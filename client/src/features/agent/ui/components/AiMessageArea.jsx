import AiHelloMsg from "./AiHelloMsg";
import AiThinking from "./AiThinking";
import { useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useLayoutEffect, useRef } from "react";

const AiMessageArea = () => {
  const { messages } = useSelector((state) => state.chat);

  const scrollContainerRef = useRef(null);

  // Track whether user is near bottom
  const shouldAutoScroll = useRef(true);

  // Detect manual scrolling
  const handleScroll = () => {
    const container = scrollContainerRef.current;

    if (!container) return;

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    shouldAutoScroll.current = distanceFromBottom < 120;
  };

  // Auto scroll during AI streaming
  useLayoutEffect(() => {
    const container = scrollContainerRef.current;

    if (!container || !shouldAutoScroll.current) return;

    // Instant scroll prevents repeated animation lag
    container.scrollTop = container.scrollHeight;
  }, [messages]);

  return (
    <div className="flex-1 min-h-0 min-w-0 w-full overflow-hidden">
      {messages?.length ? (
        <div
          ref={scrollContainerRef}
          className="h-full w-full overflow-y-auto overflow-x-hidden "
          style={{
            scrollBehavior: "auto",
            overscrollBehavior: "contain",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 px-4 md:px-8 py-8">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex w-full ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`${
                    msg.role === "user"
                      ? "max-w-[85%] md:max-w-[75%] bg-[#FC6C26] text-white rounded-2xl rounded-br-sm px-5 py-3.5"
                      : "w-full max-w-full text-gray-300"
                  }`}
                >
                  {msg.role === "user" ? (
                    <p className="whitespace-pre-wrap break-words text-[14px] leading-7">
                      {msg.content}
                    </p>
                  ) : msg.content ? (
                    <div className="markdown-content text-[14px] md:text-[15px] leading-7 break-words">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          h1: ({ children }) => (
                            <h1 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-5 tracking-tight">
                              {children}
                            </h1>
                          ),

                          h2: ({ children }) => (
                            <h2 className="text-xl md:text-2xl font-semibold text-white mt-8 mb-4 tracking-tight">
                              {children}
                            </h2>
                          ),

                          h3: ({ children }) => (
                            <h3 className="text-lg font-semibold text-white mt-6 mb-3">
                              {children}
                            </h3>
                          ),

                          p: ({ children }) => (
                            <p className="mb-4 last:mb-0 leading-7 text-gray-300">
                              {children}
                            </p>
                          ),

                          strong: ({ children }) => (
                            <strong className="font-semibold text-white">
                              {children}
                            </strong>
                          ),

                          ul: ({ children }) => (
                            <ul className="list-disc pl-6 my-4 space-y-2 marker:text-[#FC6C26]">
                              {children}
                            </ul>
                          ),

                          ol: ({ children }) => (
                            <ol className="list-decimal pl-6 my-4 space-y-3 marker:text-[#FC6C26] marker:font-semibold">
                              {children}
                            </ol>
                          ),

                          li: ({ children }) => (
                            <li className="pl-1 leading-7 text-gray-300">
                              {children}
                            </li>
                          ),

                          blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-[#FC6C26] pl-5 py-2 my-5 text-gray-400 bg-white/[0.03] rounded-r-lg">
                              {children}
                            </blockquote>
                          ),

                          code: ({ children, className }) => {
                            const isCodeBlock =
                              className?.includes("language-");

                            return isCodeBlock ? (
                              <code className="text-[#FC6C26] font-mono text-[13px]">
                                {children}
                              </code>
                            ) : (
                              <code className="bg-[#FC6C26]/10 text-[#FC6C26] border border-[#FC6C26]/10 px-1.5 py-0.5 rounded-md text-[13px] font-mono">
                                {children}
                              </code>
                            );
                          },

                          pre: ({ children }) => (
                            <pre className="bg-[#111111] border border-white/[0.08] rounded-xl p-4 md:p-5 my-5 overflow-x-auto text-[13px] leading-6 shadow-lg">
                              {children}
                            </pre>
                          ),

                          hr: () => <hr className="border-white/[0.08] my-7" />,

                          table: ({ children }) => (
                            <div className="overflow-x-auto my-5 rounded-xl border border-white/[0.08]">
                              <table className="w-full border-collapse text-sm">
                                {children}
                              </table>
                            </div>
                          ),

                          th: ({ children }) => (
                            <th className="border-b border-white/[0.08] bg-white/[0.04] px-4 py-3 text-left font-semibold text-white">
                              {children}
                            </th>
                          ),

                          td: ({ children }) => (
                            <td className="border-b border-white/[0.06] px-4 py-3 text-gray-300">
                              {children}
                            </td>
                          ),

                          a: ({ children, href }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#FC6C26] underline underline-offset-4 hover:text-[#ff8547]"
                            >
                              {children}
                            </a>
                          ),
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <AiThinking />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <AiHelloMsg />
      )}
    </div>
  );
};

export default AiMessageArea;
