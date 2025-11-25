import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, Save } from "lucide-react";
import { toast } from "sonner";

const moods = [
  { emoji: "😊", label: "Happy", value: "happy", color: "bg-accent/20" },
  { emoji: "😌", label: "Calm", value: "calm", color: "bg-skyblue/20" },
  { emoji: "😰", label: "Stressed", value: "stressed", color: "bg-destructive/20" },
  { emoji: "😢", label: "Sad", value: "sad", color: "bg-muted/30" },
  { emoji: "😴", label: "Tired", value: "tired", color: "bg-secondary/20" },
  { emoji: "🤩", label: "Excited", value: "excited", color: "bg-primary/20" },
];

interface MoodEntry {
  mood: string;
  note: string;
  date: string;
}

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<MoodEntry[]>(() => {
    const stored = localStorage.getItem("moodbuddy-mood-entries");
    return stored ? JSON.parse(stored) : [];
  });

  const handleSave = () => {
    if (!selectedMood) {
      toast.error("Please select a mood");
      return;
    }

    const newEntry: MoodEntry = {
      mood: selectedMood,
      note: note.trim(),
      date: new Date().toISOString(),
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem("moodbuddy-mood-entries", JSON.stringify(updatedEntries));

    toast.success("Mood logged successfully!");
    setSelectedMood("");
    setNote("");
  };

  const getMoodEmoji = (moodValue: string) => {
    return moods.find((m) => m.value === moodValue)?.emoji || "😊";
  };

  const getMoodLabel = (moodValue: string) => {
    return moods.find((m) => m.value === moodValue)?.label || "";
  };

  return (
    <div className="min-h-screen gradient-peaceful pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="text-center space-y-2 animate-fade-in">
          <TrendingUp className="w-12 h-12 text-primary mx-auto" />
          <h1 className="text-3xl font-bold text-foreground">Mood Tracker</h1>
          <p className="text-foreground/70">Log and track your emotional journey</p>
        </div>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-4">How are you feeling?</h3>
            <div className="grid grid-cols-3 gap-3">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`p-4 rounded-2xl transition-smooth hover:scale-105 ${
                    selectedMood === mood.value
                      ? "ring-2 ring-primary shadow-glow " + mood.color
                      : "bg-muted/30 hover:bg-muted/50"
                  }`}
                >
                  <div className="text-4xl mb-2">{mood.emoji}</div>
                  <div className="text-sm font-medium text-foreground">
                    {mood.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Add a note (optional)</h3>
            <Textarea
              placeholder="How are you feeling? What's on your mind?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[100px] rounded-2xl resize-none"
            />
          </div>

          <Button
            onClick={handleSave}
            disabled={!selectedMood}
            size="lg"
            className="w-full rounded-2xl"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Entry
          </Button>
        </Card>

        {entries.length > 0 && (
          <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Recent Entries
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {entries.slice(0, 10).map((entry, index) => (
                <div
                  key={index}
                  className="p-4 bg-muted/20 rounded-2xl space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{getMoodEmoji(entry.mood)}</span>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {getMoodLabel(entry.mood)}
                      </p>
                      <p className="text-xs text-foreground/60">
                        {new Date(entry.date).toLocaleDateString()} at{" "}
                        {new Date(entry.date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                  {entry.note && (
                    <p className="text-sm text-foreground/70 pl-12">
                      {entry.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default MoodTracker;
