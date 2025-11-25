import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { TrendingUp, Calendar, Smile } from "lucide-react";

interface MoodEntry {
  mood: string;
  date: string;
  note?: string;
}

const Statistics = () => {
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("moodbuddy-mood-entries");
    if (stored) {
      setMoodHistory(JSON.parse(stored));
    }
  }, []);

  const moodEmojis: Record<string, string> = {
    happy: "😊",
    calm: "😌",
    stressed: "😰",
    sad: "😢",
    tired: "😴",
    excited: "🤩",
  };

  const moodColors: Record<string, string> = {
    happy: "text-accent",
    calm: "text-skyblue-dark",
    stressed: "text-destructive",
    sad: "text-muted-foreground",
    tired: "text-secondary",
    excited: "text-primary",
  };

  const moodCounts = moodHistory.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostFrequentMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="min-h-screen gradient-calm pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="text-center space-y-2 animate-fade-in">
          <TrendingUp className="w-12 h-12 text-primary mx-auto mb-2" />
          <h1 className="text-3xl font-bold text-foreground">
            Your Mood Statistics
          </h1>
          <p className="text-lg text-foreground/70">
            Track your emotional journey over time
          </p>
        </div>

        {moodHistory.length === 0 ? (
          <Card className="p-8 text-center shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm">
            <Smile className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground/70">
              Start tracking your moods to see your statistics here!
            </p>
          </Card>
        ) : (
          <>
            <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm animate-slide-up">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Overview
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/30 rounded-xl p-4">
                  <p className="text-sm text-foreground/70 mb-1">Total Entries</p>
                  <p className="text-2xl font-bold text-foreground">
                    {moodHistory.length}
                  </p>
                </div>
                {mostFrequentMood && (
                  <div className="bg-muted/30 rounded-xl p-4">
                    <p className="text-sm text-foreground/70 mb-1">Most Common</p>
                    <p className={`text-2xl font-bold ${moodColors[mostFrequentMood[0]]}`}>
                      {moodEmojis[mostFrequentMood[0]]} {mostFrequentMood[0]}
                    </p>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Mood Breakdown
              </h3>
              <div className="space-y-3">
                {Object.entries(moodCounts).map(([mood, count]) => (
                  <div key={mood} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{moodEmojis[mood]}</span>
                      <span className={`font-medium capitalize ${moodColors[mood]}`}>
                        {mood}
                      </span>
                    </div>
                    <span className="text-foreground/70 font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Recent Entries
              </h3>
              <div className="space-y-3">
                {moodHistory.slice(-5).reverse().map((entry, index) => (
                  <div
                    key={index}
                    className="bg-muted/30 rounded-xl p-3 flex items-start gap-3"
                  >
                    <span className="text-2xl flex-shrink-0">{moodEmojis[entry.mood]}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`font-medium capitalize ${moodColors[entry.mood]}`}>
                          {entry.mood}
                        </span>
                        <span className="text-xs text-foreground/50">
                          {new Date(entry.date).toLocaleDateString()}
                        </span>
                      </div>
                      {entry.note && (
                        <p className="text-sm text-foreground/70 mt-1">{entry.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Statistics;
