import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import ReactMarkdown from "react-markdown";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(apiKey);

function AiAssistant({ openChat, setOpenChat }) {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      text: "Hi 👋 I am your AI Assistant. Ask me anything.",
      sender: "bot",
    },
  ]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userInput = input;

    // User message add
    setMessages((prev) => [
      ...prev,
      {
        text: userInput,
        sender: "user",
      },
    ]);

    setInput("");

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const result = await model.generateContent(userInput);

      const response = await result.response;

      const text = response.text();

      setMessages((prev) => [
        ...prev,
        {
          text,
          sender: "bot",
        },
      ]);
    } catch (error) {
      console.error("Gemini Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          text:
            error?.message ||
            "Something went wrong while connecting to Gemini.",
          sender: "bot",
        },
      ]);
    }
  };

  if (!openChat) return null;

  return (
    <div
      className="
      fixed
      bottom-6
      right-6
      w-[380px]
      h-[550px]
      bg-[#000000]
      border
      border-lime-400
      rounded-2xl
      flex
      flex-col
      overflow-hidden
      z-50
      shadow-[0_0_20px_rgba(163,230,53,0.4)]
      "
    >
      {/* Header */}
      <div className="bg-lime-400 text-black p-4 flex justify-between items-center">
        <h2 className="font-bold text-lg">
          AI Assistant
        </h2>

        <button
          onClick={() => setOpenChat(false)}
          className="font-bold text-xl"
        >
          ✖
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`
              p-3 rounded-xl max-w-[80%]
              ${
                msg.sender === "user"
                  ? "bg-lime-400 text-black ml-auto"
                  : "bg-black-700 text-white"
              }
            `}
          >
             <ReactMarkdown>
               {msg.text}
            </ReactMarkdown>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-700 flex gap-2">
        <input
          type="text"
          value={input}
          placeholder="Ask anything..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          className="
          flex-1
          p-3
          rounded-lg
          bg-black-800
          text-white
          outline-none
          "
        />

        <button
          onClick={handleSend}
          className="
          bg-lime-400
          text-black
          px-4
          rounded-lg
          font-bold
          hover:scale-105
          transition
          "
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default AiAssistant;