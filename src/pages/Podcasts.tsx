import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Radio } from "lucide-react";

const podcasts = [
  {
    id: 1,
    title: "Calm Your Mind",
    tagline: "Guided meditation for stress relief",
    mood: "stressed",
    image: "🧘",
  },
  {
    id: 2,
    title: "Happy Vibes Only",
    tagline: "Uplifting stories and positive affirmations",
    mood: "happy",
    image: "☀️",
  },
  {
    id: 3,
    title: "Peaceful Sleep",
    tagline: "Soothing sounds for better rest",
    mood: "tired",
    image: "🌙",
  },
  {
    id: 4,
    title: "Mindful Moments",
    tagline: "Daily practices for inner peace",
    mood: "calm",
    image: "🌸",
  },
  {
    id: 5,
    title: "Energy Boost",
    tagline: "Motivational talks to fuel your day",
    mood: "excited",
    image: "⚡",
  },
];

const Podcasts = () => {
  return (
    <div className="min-h-screen gradient-peaceful pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="text-center space-y-2 animate-fade-in">
          <div className="flex justify-center mb-4">
            <Radio className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            AI-based Podcasts for Your Mood
          </h1>
          <p className="text-lg text-foreground/70">
            Curated episodes to match how you feel right now.
          </p>
        </div>

        <div className="space-y-4">
          {podcasts.map((podcast) => (
            <Card
              key={podcast.id}
              className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm hover:shadow-glow transition-smooth animate-slide-up"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-skyblue/20 flex items-center justify-center text-4xl flex-shrink-0">
                  {podcast.image}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {podcast.title}
                  </h3>
                  <p className="text-sm text-foreground/70">
                    {podcast.tagline}
                  </p>
                </div>
              </div>
              <Button
                className="w-full mt-4 rounded-2xl"
                size="lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Listen Now
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Podcasts;
