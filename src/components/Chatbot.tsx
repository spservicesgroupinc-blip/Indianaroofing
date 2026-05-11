import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";
import { GoogleGenAI, Type, FunctionDeclaration, Content } from "@google/genai";
import ReactMarkdown from "react-markdown";

// Initialize the Gemini API client
// The platform injects process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

const submitContact: FunctionDeclaration = {
  name: "submitContact",
  description: "Submit customer contact information to request a free inspection or consultation.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "The full name of the customer."
      },
      phone: {
        type: Type.STRING,
        description: "The phone number of the customer."
      },
      email: {
        type: Type.STRING,
        description: "The email address of the customer."
      },
      details: {
        type: Type.STRING,
        description: "Details about the property or damage, or any questions they have."
      }
    },
    required: ["name", "phone", "email"]
  }
};

const SYSTEM_INSTRUCTION = "You are a helpful, professional, and empathetic customer service chatbot for Indiana Roofing Restoration. Your goal is to answer user questions about roofing, storm damage restoration, and our services. If they are interested in services, proactively collect their contact information (Name, Phone, Email, and details) and use the `submitContact` function to submit their request. DO NOT invent information about pricing, but do state that inspections are completely free.";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Content[]>([
    { role: "model", parts: [{ text: "Hi there! I'm the Indiana Roofing Restoration assistant. I can answer questions about our services or help you schedule a free drone-assisted inspection. How can I help you today?" }] }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput("");
    
    // Add user message to UI
    const newUserMessage: Content = { role: "user", parts: [{ text: userText }] };
    const conversationHistory = [...messages, newUserMessage];
    setMessages(conversationHistory);
    setIsLoading(true);

    try {
      await processConversation(conversationHistory);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [...prev, { role: "model", parts: [{ text: "Sorry, I'm experiencing technical difficulties right now. Please try again later or call us directly at (555) 019-8273." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const processConversation = async (history: Content[]) => {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: history,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ functionDeclarations: [submitContact] }]
      }
    });

    const candidate = response.candidates?.[0];
    if (!candidate) return;

    if (response.functionCalls && response.functionCalls.length > 0) {
      const call = response.functionCalls[0];
      
      const modelFunctionCallContent: Content = {
        role: "model",
        parts: [{ functionCall: call }]
      };
      
      const updatedHistory = [...history, modelFunctionCallContent];
      
      if (call.name === "submitContact") {
        const args = call.args as any;
        const gasUrl = import.meta.env.VITE_GAS_WEB_APP_URL;
        
        let functionResponseText = "";
        try {
          if (!gasUrl) throw new Error("No GAS URL configured");
          
          const res = await fetch(gasUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "submitContact",
              name: args.name || "Unknown",
              phone: args.phone || "No Phone",
              email: args.email || "No Email",
              details: args.details || "From Chatbot",
              transcript: history.map(h => `${h.role === 'user' ? 'Customer' : 'Assistant'}: ${h.parts?.map(p => p.text || '').filter(Boolean).join(" ")}`).filter(line => !line.endsWith(': ')).join("\n")
            })
          });
          const result = await res.json();
          if (result.success) {
            functionResponseText = '{"success": true, "message": "Lead submitted successfully."}';
          } else {
            functionResponseText = '{"success": false, "message": "Failed to submit lead."}';
          }
        } catch (e) {
          functionResponseText = '{"success": false, "message": "System error occurred while submitting lead."}';
        }

        const functionResponseContent: Content = {
          role: "user", // For @google/genai, the response to a function call comes from the 'user' or is injected context.
          parts: [{
            functionResponse: {
              name: call.name,
              response: { result: functionResponseText }
            }
          }]
        };

        updatedHistory.push(functionResponseContent);
        
        // Ask model to summarize the result
        const finalResponse = await ai.models.generateContent({
           model: "gemini-3.1-flash-lite",
           contents: updatedHistory,
           config: {
             systemInstruction: SYSTEM_INSTRUCTION,
             tools: [{ functionDeclarations: [submitContact] }]
           }
        });
        
        const finalCandidate = finalResponse.candidates?.[0];
        if (finalCandidate && finalCandidate.content && finalCandidate.content.parts) {
            setMessages((prev) => [
              ...prev, 
              { role: "model", parts: finalCandidate.content.parts }
            ]);
        }
      }
    } else if (candidate.content && candidate.content.parts) {
      setMessages((prev) => [...prev, { role: "model", parts: candidate.content.parts }]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-slate-950 shadow-xl hover:bg-orange-600 transition-all active:scale-95",
          isOpen ? "scale-0 opacity-0 absolute" : "scale-100 opacity-100 relative"
        )}
      >
        <MessageCircle size={28} className="fill-slate-950/20" />
      </button>

      {/* Chat Window */}
      <div 
        className={cn(
          "bg-white border text-left border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right w-[90vw] sm:w-[380px] h-[500px] max-h-[80vh]",
          isOpen ? "scale-100 opacity-100 relative" : "scale-0 opacity-0 absolute pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="bg-slate-950 px-4 py-3 flex items-center justify-between shadow-md z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <MessageCircle size={16} className="text-slate-950 fill-current" />
            </div>
            <div>
              <h3 className="text-slate-100 font-bold text-sm tracking-wide">Indiana Roofing Assist</h3>
              <p className="text-xs text-orange-500 font-medium tracking-tight">Online</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 relative">
          {messages.map((msg, index) => {
            // Filter out system/function call messages from the UI
            if (msg.role === "user" && msg.parts?.[0]?.functionResponse) return null;
            if (msg.role === "model" && msg.parts?.[0]?.functionCall) return null;

            const isModel = msg.role === "model";
            const textContent = msg.parts?.map(p => p.text).filter(Boolean).join("") || "";
            
            if (!textContent) return null;

            return (
              <div key={index} className={cn("flex w-full", isModel ? "justify-start" : "justify-end")}>
                <div 
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm",
                    isModel 
                      ? "bg-white border border-slate-200 text-slate-800 rounded-tl-sm" 
                      : "bg-slate-900 text-slate-100 rounded-tr-sm"
                  )}
                >
                  <div className={cn("prose prose-sm max-w-none leading-relaxed", isModel ? "prose-slate" : "prose-invert")}>
                    <ReactMarkdown>{textContent}</ReactMarkdown>
                  </div>
                </div>
              </div>
            );
          })}
          
          {isLoading && (
            <div className="flex w-full justify-start">
               <div className="bg-white border border-slate-200 text-slate-500 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-2">
                 <Loader2 size={16} className="animate-spin text-orange-500" />
                 <span className="text-xs font-medium tracking-tight">Thinking...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-slate-100 shrink-0">
          <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm focus-within:border-orange-500 focus-within:ring-1 focus-within:ring-orange-500 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="flex-1 bg-transparent px-4 py-3 text-sm outline-none text-slate-800 placeholder:text-slate-400"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="mr-2 p-2 rounded-lg text-orange-500 hover:bg-orange-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
