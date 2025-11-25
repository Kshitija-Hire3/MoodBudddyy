import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/contexts/UserContext";
import { Sparkles } from "lucide-react";

const NameInput = () => {
  const [name, setName] = useState("");
  const { setUserName } = useUser();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (name.trim()) {
      setUserName(name.trim());
      navigate("/personalization");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gradient-peaceful px-6 py-12">
      <div className="max-w-md w-full space-y-8 animate-slide-up">
        <div className="text-center space-y-4">
          <Sparkles className="w-16 h-16 text-primary mx-auto animate-pulse-soft" />
          <h1 className="text-4xl font-bold text-foreground">
            Hey there!
          </h1>
          <p className="text-xl text-foreground/80">
            What's your name?
          </p>
        </div>

        <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 shadow-soft space-y-6">
          <Input
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleContinue()}
            className="h-14 text-lg rounded-2xl bg-background border-2 border-border focus:border-primary transition-smooth"
            autoFocus
          />

          <Button
            onClick={handleContinue}
            disabled={!name.trim()}
            size="lg"
            className="w-full h-14 text-lg font-semibold rounded-2xl shadow-soft hover:shadow-glow transition-smooth"
          >
            Continue
          </Button>
        </div>

        <p className="text-center text-sm text-foreground/60">
          We'll use this to personalize your experience
        </p>
      </div>
    </div>
  );
};

export default NameInput;
