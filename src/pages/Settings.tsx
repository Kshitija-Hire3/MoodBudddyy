import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, Moon, Sun, RefreshCw, User } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { userName, setUserName } = useUser();
  const navigate = useNavigate();
  const [newName, setNewName] = useState(userName || "");

  const handleNameChange = () => {
    if (newName.trim() && newName !== userName) {
      setUserName(newName.trim());
      toast.success("Name updated successfully!");
    }
  };

  const handleResetPersonalization = () => {
    if (confirm("Are you sure you want to reset your personalization answers? This cannot be undone.")) {
      localStorage.removeItem("moodbuddy-personalization");
      toast.success("Personalization reset! Redirecting...");
      setTimeout(() => navigate("/personalization"), 1500);
    }
  };

  return (
    <div className="min-h-screen gradient-peaceful pb-20">
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <div className="text-center space-y-2 animate-fade-in">
          <SettingsIcon className="w-12 h-12 text-primary mx-auto" />
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-foreground/70">Customize your experience</p>
        </div>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Profile</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <div className="flex gap-2">
                <Input
                  id="name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="flex-1 rounded-xl"
                />
                <Button
                  onClick={handleNameChange}
                  disabled={!newName.trim() || newName === userName}
                  className="rounded-xl"
                >
                  Update
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-primary" />
                ) : (
                  <Sun className="w-5 h-5 text-primary" />
                )}
                <div>
                  <h3 className="font-semibold text-foreground">Dark Mode</h3>
                  <p className="text-sm text-foreground/60">
                    Switch between light and dark themes
                  </p>
                </div>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
            </div>
          </div>

          <div className="border-t border-border pt-6 space-y-4">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Reset</h3>
            </div>

            <Button
              onClick={handleResetPersonalization}
              variant="outline"
              className="w-full rounded-xl"
            >
              Reset Personalization Questions
            </Button>
          </div>
        </Card>

        <Card className="p-6 shadow-soft rounded-3xl bg-card/80 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-3">About MoodBuddy</h3>
          <p className="text-sm text-foreground/70 leading-relaxed">
            MoodBuddy is your personal companion for emotional wellness. Track your moods,
            express your thoughts through journaling, and chat with our AI companion for
            support and guidance.
          </p>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Settings;
