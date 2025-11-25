import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { BookOpen, Save, Sparkles } from "lucide-react";
import { toast } from "sonner";

const prompts = [
  "What went well today?",
  "Something I'm grateful for...",
  "What's on my mind right now?",
  "A challenge I faced today and how I handled it",
  "Three things that made me smile today",
];

interface JournalEntry {
  content: string;
  date: string;
}

const Journal = () => {
  const [content, setContent] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    const stored = localStorage.getItem("moodbuddy-journal-entries");
    return stored ? JSON.parse(stored) : [];
  });

  const handleSave = () => {
    if (!content.trim()) {
      toast.error("Please write something first");
      return;
    }

    const newEntry: JournalEntry = {
      content: content.trim(),
      date: new Date().toISOString(),
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem("moodbuddy-journal-entries", JSON.stringify(updatedEntries));

    toast.success("Journal entry saved! ✨", {
      description: "Your thoughts are safely stored.",
    });
    setContent("");
  };

  const handlePromptClick = (prompt: string) => {
    setContent((prev) => (prev ? `${prev}\n\n${prompt} ` : `${prompt} `));
  };

  return (
    <div className="min-h-screen gradient-calm pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="text-center space-y-2 animate-fade-in">
          <BookOpen className="w-12 h-12 text-primary mx-auto" />
          <h1 className="text-3xl font-bold text-foreground">Journal</h1>
          <p className="text-foreground/70">Express your thoughts and feelings</p>
        </div>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Writing Prompts</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {prompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handlePromptClick(prompt)}
                className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-sm font-medium transition-smooth hover:scale-105"
              >
                {prompt}
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm space-y-4">
          <Textarea
            placeholder="Start writing your thoughts..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[300px] text-base leading-relaxed rounded-2xl resize-none"
          />

          <Button
            onClick={handleSave}
            disabled={!content.trim()}
            size="lg"
            className="w-full rounded-2xl"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Entry
          </Button>
        </Card>

        {entries.length > 0 && (
          <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm space-y-4">
            <h3 className="font-semibold text-foreground">Recent Entries</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {entries.slice(0, 5).map((entry, index) => (
                <div
                  key={index}
                  className="p-4 bg-muted/20 rounded-2xl space-y-2"
                >
                  <p className="text-sm text-foreground/70">
                    {new Date(entry.date).toLocaleDateString()} at{" "}
                    {new Date(entry.date).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {entry.content.length > 200
                      ? entry.content.substring(0, 200) + "..."
                      : entry.content}
                  </p>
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

export default Journal;
