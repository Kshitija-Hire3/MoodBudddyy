import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Heart, Sparkles } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gradient-calm px-6 py-12">
      <div className="max-w-md w-full text-center space-y-8 animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-glow animate-float">
              <Heart className="w-12 h-12 text-primary-foreground fill-primary-foreground" />
            </div>
            <Sparkles className="w-6 h-6 text-accent absolute -top-2 -right-2 animate-pulse-soft" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-foreground">
            MoodBuddy
          </h1>
          <p className="text-xl text-foreground/80 font-medium">
            Your daily companion for calm and clarity
          </p>
        </div>

        <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-6 shadow-soft space-y-4">
          <p className="text-foreground/70 leading-relaxed">
            A personal emotional wellness space powered by reflection, journaling, and AI guidance.
            Track your moods, express your thoughts, and discover inner peace.
          </p>
        </div>

        <Button
          onClick={() => navigate("/name")}
          size="lg"
          className="w-full h-14 text-lg font-semibold rounded-2xl shadow-soft hover:shadow-glow transition-smooth bg-primary hover:bg-primary/90"
        >
          Get Started
        </Button>

        <p className="text-sm text-foreground/60 mt-4">
          Begin your journey to emotional wellness
        </p>
      </div>
    </div>
  );
};

export default Landing;
