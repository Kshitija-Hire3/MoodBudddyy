import { useState, useEffect } from "react";
import { useUser } from "@/contexts/UserContext";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Smile, Meh, Frown, Heart, Sparkles, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const moods = [
  { emoji: "😊", label: "Happy", value: "happy", color: "text-accent" },
  { emoji: "😌", label: "Calm", value: "calm", color: "text-skyblue-dark" },
  { emoji: "😰", label: "Stressed", value: "stressed", color: "text-destructive" },
  { emoji: "😢", label: "Sad", value: "sad", color: "text-muted-foreground" },
  { emoji: "😴", label: "Tired", value: "tired", color: "text-secondary" },
  { emoji: "🤩", label: "Excited", value: "excited", color: "text-primary" },
];

const moodSuggestions: Record<string, { message: string; activities: string[] }> = {
  happy: {
    message: "That's wonderful! Keep this positive energy going!",
    activities: ["Share your joy in your journal", "Listen to uplifting music", "Connect with friends"],
  },
  calm: {
    message: "Beautiful! You're in a peaceful state.",
    activities: ["Meditate for 5 minutes", "Read something inspiring", "Take a mindful walk"],
  },
  stressed: {
    message: "Take a deep breath. You've got this.",
    activities: ["Try a 2-minute breathing exercise", "Journal your thoughts", "Talk to our AI companion"],
  },
  sad: {
    message: "It's okay to feel this way. Be gentle with yourself.",
    activities: ["Write down what you're feeling", "Listen to calming music", "Chat with our AI companion"],
  },
  tired: {
    message: "Rest is important. Take time to recharge.",
    activities: ["Take a short nap", "Practice gentle stretching", "Listen to relaxing sounds"],
  },
  excited: {
    message: "That energy is amazing! Channel it positively!",
    activities: ["Plan something fun", "Share your excitement", "Start a new creative project"],
  },
};

const Dashboard = () => {
  const { userName, isOnboarded } = useUser();
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [todaysMood, setTodaysMood] = useState<string | null>(() => {
    const stored = localStorage.getItem("moodbuddy-today-mood");
    const data = stored ? JSON.parse(stored) : null;
    if (data && data.date === new Date().toDateString()) {
      return data.mood;
    }
    return null;
  });

  useEffect(() => {
    if (!isOnboarded) {
      navigate("/");
    }
  }, [isOnboarded, navigate]);

  const handleMoodSelect = (moodValue: string) => {
    setSelectedMood(moodValue);
    setTodaysMood(moodValue);
    localStorage.setItem(
      "moodbuddy-today-mood",
      JSON.stringify({ mood: moodValue, date: new Date().toDateString() })
    );
  };

  const suggestion = selectedMood ? moodSuggestions[selectedMood] : null;

  if (!isOnboarded) {
    return null;
  }

  return (
    <div className="min-h-screen gradient-calm pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">MoodBuddy</h2>
        </div>
        
        <div className="text-center space-y-2 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">
            Hi, {userName}! 👋
          </h1>
          <p className="text-lg text-foreground/70">
            How are you feeling today?
          </p>
        </div>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm animate-slide-up">
          <div className="grid grid-cols-3 gap-4">
            {moods.map((mood) => (
              <button
                key={mood.value}
                onClick={() => handleMoodSelect(mood.value)}
                className={`p-4 rounded-2xl transition-smooth hover:scale-105 ${
                  todaysMood === mood.value
                    ? "bg-primary/20 ring-2 ring-primary shadow-glow"
                    : "bg-muted/30 hover:bg-muted/50"
                }`}
              >
                <div className="text-4xl mb-2">{mood.emoji}</div>
                <div className={`text-sm font-medium ${mood.color}`}>
                  {mood.label}
                </div>
              </button>
            ))}
          </div>
        </Card>

        {suggestion && (
          <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm animate-fade-in space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">
                {suggestion.message}
              </h3>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-foreground/70 font-medium">
                Try these activities:
              </p>
              {suggestion.activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl"
                >
                  <Heart className="w-4 h-4 text-accent flex-shrink-0" />
                  <p className="text-sm text-foreground">{activity}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Card
            className="p-6 shadow-soft rounded-3xl bg-gradient-to-br from-primary/20 to-skyblue/20 cursor-pointer hover:scale-105 transition-smooth"
            onClick={() => navigate("/chat")}
          >
            <Sparkles className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Talk to Buddy 🤖</h3>
            <p className="text-sm text-foreground/70">
              Chat for support and guidance
            </p>
          </Card>

          <Card
            className="p-6 shadow-soft rounded-3xl bg-gradient-to-br from-accent/20 to-mintgreen/20 cursor-pointer hover:scale-105 transition-smooth"
            onClick={() => navigate("/journal")}
          >
            <Smile className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Journal</h3>
            <p className="text-sm text-foreground/70">
              Express your thoughts
            </p>
          </Card>
        </div>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Daily Affirmation
          </h3>
          <p className="text-foreground/80 italic leading-relaxed">
            "You are capable of amazing things. Take one step at a time, and be proud of your progress."
          </p>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
