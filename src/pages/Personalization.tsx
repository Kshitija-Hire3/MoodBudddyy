import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/contexts/UserContext";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const questions = [
  {
    id: "enjoy",
    question: "What do you enjoy doing?",
    options: [
      { emoji: "📚", label: "Reading" },
      { emoji: "🎵", label: "Music" },
      { emoji: "⚽", label: "Sports" },
      { emoji: "🧘", label: "Meditation" },
      { emoji: "🎨", label: "Painting" },
      { emoji: "✍️", label: "Writing" },
      { emoji: "🌱", label: "Gardening" },
      { emoji: "🎮", label: "Gaming" },
      { emoji: "🍳", label: "Cooking" },
    ],
  },
  {
    id: "explore",
    question: "What would you like to try or explore to feel better?",
    options: [
      { emoji: "📔", label: "Journaling" },
      { emoji: "🧘‍♀️", label: "Yoga" },
      { emoji: "💨", label: "Breathing exercises" },
      { emoji: "🤖", label: "AI-guided therapy" },
      { emoji: "🌸", label: "Mindfulness" },
      { emoji: "🎶", label: "Music therapy" },
      { emoji: "🌳", label: "Nature walks" },
      { emoji: "🎭", label: "Creative arts" },
      { emoji: "💬", label: "Talking to someone" },
    ],
  },
  {
    id: "relax",
    question: "What calms or relaxes you the most?",
    options: [
      { emoji: "🎵", label: "Music" },
      { emoji: "🌿", label: "Nature" },
      { emoji: "📖", label: "Reading" },
      { emoji: "🧘", label: "Meditation" },
      { emoji: "🎨", label: "Art" },
      { emoji: "🎬", label: "Watching movies" },
      { emoji: "👥", label: "Talking to friends" },
      { emoji: "😴", label: "Sleeping" },
      { emoji: "🏃", label: "Exercise" },
    ],
  },
];

const Personalization = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [customInput, setCustomInput] = useState("");
  const { setPersonalization } = useUser();
  const navigate = useNavigate();

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];

  const handleSelectOption = (option: string) => {
    setAnswers((prev) => {
      const currentAnswers = prev[question.id] || [];
      const isSelected = currentAnswers.includes(option);
      
      return {
        ...prev,
        [question.id]: isSelected
          ? currentAnswers.filter((a) => a !== option)
          : [...currentAnswers, option],
      };
    });
    setCustomInput("");
  };

  const handleCustomInput = () => {
    if (customInput.trim()) {
      setAnswers((prev) => {
        const currentAnswers = prev[question.id] || [];
        return {
          ...prev,
          [question.id]: [...currentAnswers, customInput.trim()],
        };
      });
      setCustomInput("");
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setCustomInput("");
    } else {
      setPersonalization({
        enjoy: answers.enjoy?.join(", ") || "",
        explore: answers.explore?.join(", ") || "",
        relax: answers.relax?.join(", ") || "",
      });
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      setCustomInput("");
    }
  };

  const isAnswered = !!answers[question.id]?.length;

  return (
    <div className="min-h-screen flex flex-col gradient-serene px-6 py-12">
      <div className="max-w-2xl w-full mx-auto space-y-8 animate-fade-in flex-1 flex flex-col">
        <div className="space-y-4">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-foreground/60 text-center">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        <div className="flex-1 flex flex-col justify-center space-y-8">
          <h2 className="text-3xl font-bold text-foreground text-center">
            {question.question}
          </h2>

          <div className="grid grid-cols-3 gap-3">
            {question.options.map((option) => {
              const isSelected = answers[question.id]?.includes(option.label);
              return (
                <button
                  key={option.label}
                  onClick={() => handleSelectOption(option.label)}
                  className={`p-4 rounded-2xl bg-card shadow-soft transition-smooth hover:shadow-glow hover:scale-105 ${
                    isSelected
                      ? "ring-2 ring-primary bg-primary/10"
                      : ""
                  }`}
                >
                  <div className="text-4xl mb-2">{option.emoji}</div>
                  <div className="text-sm font-medium text-foreground">
                    {option.label}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-4 shadow-soft">
            <p className="text-sm font-medium text-foreground/70 mb-2">
              Or type your own:
            </p>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Other..."
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleCustomInput()}
                className="rounded-xl"
              />
              <Button
                onClick={handleCustomInput}
                disabled={!customInput.trim()}
                className="rounded-xl"
              >
                Add
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          {currentQuestion > 0 && (
            <Button
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="rounded-2xl flex-1"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!isAnswered}
            size="lg"
            className="rounded-2xl flex-1"
          >
            {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Personalization;
