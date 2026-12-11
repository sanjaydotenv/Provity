import {
  Send,
  Activity,
  Paperclip,
  Mic,
  PanelLeftOpen,
  X,
  Square,
} from "lucide-react";

import AiSideBar from "../components/AiSideBar";
import AiMessageArea from "../components/AiMessageArea";
import BackBtn from "../../../provity/ui/components/BackBtn";
import MicBall from "../components/MicBall";

import { useChatHook } from "../../hooks/chatHook";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

const AIAgentPage = () => {
  const [isMicOn, setIsMicOn] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);

  const audioChunksRef = useRef([]);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);

  const { accessToken } = useSelector((state) => state.auth);

  const {
    handleAllConversation,
    handleUserMessage,
    handleUserMessageSend,
    userMessage,
  } = useChatHook();

  // Load conversations
  useEffect(() => {
    if (!accessToken) return;

    handleAllConversation(accessToken);
  }, [accessToken]);

  // Stop microphone and recording
  const stopMicrophone = () => {
    const mediaRecorder = mediaRecorderRef.current;

    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
    }

    setIsRecording(false);
  };

  // Close voice mode
  const closeVoiceMode = () => {
    stopMicrophone();
    setIsMicOn(false);
  };

  // Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeVoiceMode();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Start microphone recording
  const startRecording = async () => {
    try {
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      // Collect audio data
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      // Recording stopped
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: mediaRecorder.mimeType,
        });

        console.log("Recorded audio:", audioBlob);
        console.log("Audio size:", audioBlob.size, "bytes");

        const formData = new FormData();

        formData.append("audio", audioBlob, "recording.webm");

        try {
          // Backend ko HTTP POST request
          const response = await fetch("/api/voice", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            body: formData,
          });

          const data = await response.json();

          console.log("Backend response:", data);

          if (data.success && data.audioUrl) {
            const audio = new Audio(`http://localhost:3000${data.audioUrl}`);

            await audio.play();
          }
        } catch (error) {
          console.error("Audio upload error:", error);
        }

        if (audioBlob.size > 0) {
          const audioUrl = URL.createObjectURL(audioBlob);

          setRecordedAudio((previousUrl) => {
            if (previousUrl) {
              URL.revokeObjectURL(previousUrl);
            }

            return audioUrl;
          });
        }

        // Release microphone
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => {
            track.stop();
          });

          streamRef.current = null;
        }

        setIsRecording(false);
      };

      mediaRecorder.start();

      setIsRecording(true);
    } catch (error) {
      console.error("Microphone error:", error);

      setIsRecording(false);
      setIsMicOn(false);

      alert("Microphone permission allow karo.");
    }
  };

  // Mic button toggle
  const handleMicClick = async () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
      return;
    }

    await startRecording();
  };

  // Open voice mode and start microphone
  const openVoiceMode = () => {
    setIsMicOn(true);
    handleMicClick();
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
      }

      if (recordedAudio) {
        URL.revokeObjectURL(recordedAudio);
      }
    };
  }, [recordedAudio]);

  return (
    <div className="w-full h-screen overflow-hidden bg-[var(--main-bg)] text-[var(--text-color)] flex">
      {/* SIDEBAR */}
      <AiSideBar />

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 h-full flex flex-col">
        {/* HEADER */}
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

        {/* CHAT WORKSPACE */}
       <main className="relative flex-1 min-h-0 min-w-0 flex flex-col max-w-6xl w-full mx-auto px-4 md:px-8">
          {/* MESSAGES */}
          <AiMessageArea />

          {/* INPUT AREA */}
          {!isMicOn && (
            <div className="sticky bottom-0 w-full pb-6 pt-4 bg-[var(--main-bg)]">
              <div className="max-w-3xl mx-auto">
                <div className="border border-white/15 rounded-2xl bg-[var(--main-bg-2)]/70 focus-within:border-[var(--primary-color)]/60 transition-all shadow-2xl">
                  {/* TEXTAREA */}
                  <textarea
                    value={userMessage}
                    onInput={handleUserMessage}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        handleUserMessageSend();
                      }
                    }}
                    placeholder="Assign a task to your agent..."
                    rows={2}
                    className="w-full resize-none bg-transparent outline-none border-none px-5 pt-5 pb-3 text-sm text-white placeholder:text-white/30"
                  />

                  {/* INPUT CONTROLS */}
                  <div className="flex items-center justify-between px-4 pb-3">
                    <div className="flex items-center gap-2">
                      {/* ATTACHMENT */}
                      <button
                        type="button"
                        className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition"
                      >
                        <Paperclip size={17} />
                      </button>

                      {/* MIC BUTTON */}
                      <button
                        type="button"
                        onClick={openVoiceMode}
                        className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition"
                        title="Open voice mode"
                      >
                        <Mic size={17} />
                      </button>

                      <span className="hidden sm:block text-[10px] text-white/25 ml-1">
                        Shift + Enter for new line
                      </span>
                    </div>

                    {/* SEND BUTTON */}
                    <button
                      type="button"
                      onClick={handleUserMessageSend}
                      className="w-10 h-10 rounded-xl bg-[var(--primary-color)] text-white flex items-center justify-center hover:bg-[var(--primary-color2)] transition"
                    >
                      <Send size={17} />
                    </button>
                  </div>
                </div>

                <p className="text-center text-[10px] text-white/25 mt-3">
                  Provity Agent can make mistakes. Review important actions
                  before execution.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* VOICE MODE OVERLAY */}
      {isMicOn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md">
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={closeVoiceMode}
            className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition"
            title="Close voice mode"
          >
            <X size={20} />
          </button>

          {/* VOICE CONTENT */}
          <div className="flex flex-col items-center justify-center">
            <MicBall isListening={isRecording} />

            <span className="mt-4 text-[10px] uppercase tracking-[0.2em] text-white/30">
              {isRecording ? "Listening..." : "Voice mode"}
            </span>

            <p className="mt-3 text-sm text-white/50">
              {isRecording
                ? "Speak to your personal AI assistant"
                : "Recording stopped"}
            </p>

            {/* STOP / RECORD BUTTON */}
            <button
              type="button"
              onClick={handleMicClick}
              className="mt-8 w-14 h-14 rounded-full flex items-center justify-center bg-[var(--primary-color)] text-white hover:bg-[var(--primary-color2)] transition"
              title={isRecording ? "Stop recording" : "Start recording"}
            >
              {isRecording ? <Square size={20} /> : <Mic size={22} />}
            </button>

            {/* RECORDED AUDIO PLAYER */}
            {recordedAudio && !isRecording && (
              <audio src={recordedAudio} controls className="mt-6 w-[280px]" />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAgentPage;
