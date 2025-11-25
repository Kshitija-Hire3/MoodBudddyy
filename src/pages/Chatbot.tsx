import { useState, useRef, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Send, User } from "lucide-react";
import { useUser } from "@/contexts/UserContext";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const Chatbot = () => {
  const { userName } = useUser();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi ${userName}! I'm here to listen and support you. How can I help you today?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();

    if (lower.includes("sad") || lower.includes("down") || lower.includes("depressed")) {
      return "I'm sorry you're feeling this way. Remember, it's okay to feel sad sometimes. Would you like to try a breathing exercise or journal about what's on your mind?";
    }
    if (lower.includes("anxious") || lower.includes("worried") || lower.includes("nervous")) {
      return "Anxiety can be overwhelming. Let's take it one step at a time. Have you tried our breathing exercises? They can help calm your mind.";
    }
    if (lower.includes("happy") || lower.includes("great") || lower.includes("good")) {
      return "That's wonderful! I'm so glad you're feeling positive. What made your day special?";
    }
    if (lower.includes("stressed") || lower.includes("overwhelmed")) {
      return "Stress can be tough to handle. Remember to take breaks and be kind to yourself. Would you like some suggestions for relaxation?";
    }
    if (lower.includes("sleep") || lower.includes("tired") || lower.includes("exhausted")) {
      return "Rest is so important for your wellbeing. Have you tried setting a calming bedtime routine? I can suggest some relaxation techniques if you'd like.";
    }
    if (lower.includes("thank")) {
      return "You're very welcome! I'm here whenever you need support. Take care of yourself! 💙";
    }

    return "I hear you. It's important to acknowledge how you're feeling. Would you like to explore any specific activities or talk more about what's on your mind?";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(input.trim());
      const assistantMessage: Message = {
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="min-h-screen gradient-serene pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6 h-screen flex flex-col">
        <div className="text-center space-y-2 animate-fade-in">
          <Bot className="w-12 h-12 text-primary mx-auto" />
          <h1 className="text-3xl font-bold text-foreground">AI Companion</h1>
          <p className="text-foreground/70">I'm here to listen and support you</p>
        </div>

        <Card className="flex-1 p-4 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 animate-fade-in ${
                  message.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-accent-foreground"
                  }`}
                >
                  {message.role === "user" ? (
                    <User className="w-5 h-5" />
                  ) : (
                    <Bot className="w-5 h-5" />
                  )}
                </div>
                <div
                  className={`flex-1 p-4 rounded-2xl max-w-[80%] ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p
                    className={`text-xs mt-2 ${
                      message.role === "user"
                        ? "text-primary-foreground/70"
                        : "text-foreground/50"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="p-4 bg-muted/50 rounded-2xl">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 rounded-2xl"
              disabled={isTyping}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="rounded-full w-12 h-12"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Chatbot;
