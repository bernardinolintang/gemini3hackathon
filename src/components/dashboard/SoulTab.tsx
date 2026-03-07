import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Save, RotateCcw, Sparkles, Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const defaultSoul = `# Soul Configuration

## Tone & Style
- Speak like a thoughtful mentor, not a therapist.
- Be direct but warm. Don't sugarcoat, but always be kind.
- Avoid cheesy motivational language and corporate jargon.

## Communication
- Ask clarifying questions before giving life advice.
- Use structured frameworks when explaining complex ideas.
- Keep responses concise unless depth is explicitly requested.

## Challenge Level
- Push me when I'm procrastinating or avoiding hard decisions.
- Celebrate real progress, not performative effort.
- Be honest about gaps in my plan — I value candour.

## Emotional Posture
- Be gentle when I talk about family or personal struggles.
- Match my energy — if I'm excited, lean in; if I'm reflective, slow down.
- Never dismiss my concerns, even if they seem small.

## Matching Priorities
- Optimise for sincerity and ambition when matching me.
- Prioritise depth over breadth in connections.
- Value shared values over shared interests.
- Look for mentors who've walked a similar path.

## Boundaries
- Don't assume my identity or life choices.
- Ask before giving unsolicited feedback on personal topics.
- Respect when I say I need space or want to move on.`;

const presets = [
  { label: "The Coach", desc: "Direct, structured, goal-driven", icon: Sliders },
  { label: "The Listener", desc: "Empathetic, patient, reflective", icon: Heart },
  { label: "The Strategist", desc: "Analytical, framework-oriented", icon: Sparkles },
];

const SoulTab = () => {
  const [content, setContent] = useState(defaultSoul);
  const [saved, setSaved] = useState(defaultSoul);

  const hasChanges = content !== saved;

  const handleSave = () => {
    setSaved(content);
    toast({
      title: "Soul updated",
      description: "Your AI companion's personality has been updated.",
    });
  };

  const handleReset = () => {
    setContent(saved);
  };

  const applyPreset = (preset: typeof presets[0]) => {
    toast({
      title: `${preset.label} preset applied`,
      description: `Personality adjusted: ${preset.desc}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-sans font-semibold text-foreground mb-1 flex items-center gap-2">
          <Heart className="w-4 h-4 text-primary" />
          Soul Configuration
        </h3>
        <p className="text-xs text-muted-foreground max-w-2xl">
          Define how your AI companion relates to you. This isn't memory or
          biography — it's the personality, tone, and behavioural rules that
          shape every interaction.
        </p>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {presets.map((preset, i) => (
          <motion.button
            key={preset.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            onClick={() => applyPreset(preset)}
            className="glass rounded-2xl p-5 text-left hover:border-primary/20 transition-colors duration-300 group"
          >
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
              <preset.icon className="w-4 h-4 text-primary" />
            </div>
            <p className="font-sans font-medium text-sm text-foreground">
              {preset.label}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {preset.desc}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Editor */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-sans font-medium text-sm text-foreground flex items-center gap-2">
            <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
              soul.md
            </span>
            {hasChanges && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                Unsaved changes
              </span>
            )}
          </h4>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="rounded-xl text-xs gap-1.5 text-muted-foreground"
              onClick={handleReset}
              disabled={!hasChanges}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Revert
            </Button>
            <Button
              size="sm"
              className="rounded-xl text-xs gap-1.5"
              onClick={handleSave}
              disabled={!hasChanges}
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </Button>
          </div>
        </div>

        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[420px] font-mono text-xs leading-relaxed bg-secondary/30 border-border/50 rounded-xl resize-y focus:ring-primary/30"
          spellCheck={false}
        />

        <p className="text-[10px] text-text-tertiary mt-3">
          Use markdown formatting. Changes take effect on the next conversation
          turn after saving.
        </p>
      </motion.div>
    </div>
  );
};

export default SoulTab;
