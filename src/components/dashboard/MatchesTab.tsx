import { motion } from "framer-motion";
import { Users, Sparkles, ArrowRight, Star, Briefcase, GraduationCap, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const matches = [
  {
    name: "Sarah Chen",
    role: "Senior UX Researcher at Spotify",
    compatibility: 92,
    avatar: "SC",
    reasons: [
      "Transitioned from psychology to UX 3 years ago",
      "Mentors early-career researchers",
      "Shares your value of deep, authentic conversations",
    ],
    tags: ["UX Research", "Psychology", "Mentor"],
    intro: "Sarah's journey from clinical psychology to UX mirrors yours. She actively mentors people in transition and values sincerity — a strong personality fit.",
  },
  {
    name: "James Okafor",
    role: "Product Designer at Linear",
    compatibility: 87,
    avatar: "JO",
    reasons: [
      "Background in behavioural science",
      "Active in the design thinking community you're exploring",
      "Looking for a research-oriented collaborator",
    ],
    tags: ["Product Design", "Collaboration", "Behavioural Science"],
    intro: "James is building a side project in behavioural nudges and needs someone with your psychology expertise. Great potential for a collaborative relationship.",
  },
  {
    name: "Priya Sharma",
    role: "Career Coach & Ex-McKinsey",
    compatibility: 81,
    avatar: "PS",
    reasons: [
      "Specialises in career transitions into tech",
      "Structured framework approach matches your style",
      "Has guided 40+ professionals through similar pivots",
    ],
    tags: ["Career Coach", "Transition", "Structured"],
    intro: "Priya's coaching style is direct and framework-driven — exactly how you prefer to receive guidance. She's helped dozens make the psychology-to-tech leap.",
  },
  {
    name: "Alex Rivera",
    role: "Founder, MindShift Community",
    compatibility: 74,
    avatar: "AR",
    reasons: [
      "Runs a community for career changers",
      "Strong overlap with your growth mindset values",
      "Could connect you to a wider network of transitioners",
    ],
    tags: ["Community", "Networking", "Growth"],
    intro: "Alex's community is a curated space for ambitious career changers. Joining could give you both peer support and visibility.",
  },
];

const tagIcons: Record<string, typeof Briefcase> = {
  "UX Research": GraduationCap,
  Mentor: Star,
  Collaboration: Users,
  "Career Coach": Briefcase,
  Community: Users,
};

const MatchesTab = () => (
  <div className="space-y-6">
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-sans font-semibold text-foreground flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          Curated Matches
        </h3>
        <span className="text-xs text-muted-foreground">{matches.length} people discovered</span>
      </div>
      <p className="text-xs text-muted-foreground mb-6">
        Your agent explored relevant clusters and scored these introductions based on your goals, values, and communication style.
      </p>
    </div>

    <div className="space-y-4">
      {matches.map((match, i) => (
        <motion.div
          key={match.name}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="glass rounded-2xl p-6 group hover:border-primary/20 transition-colors duration-300"
        >
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
              {match.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="font-sans font-semibold text-foreground">{match.name}</h4>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span className="text-sm font-semibold text-primary">{match.compatibility}%</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{match.role}</p>
            </div>
          </div>

          {/* Compatibility bar */}
          <div className="w-full h-1 rounded-full bg-secondary mb-4">
            <motion.div
              className="h-full rounded-full bg-primary/60"
              initial={{ width: 0 }}
              animate={{ width: `${match.compatibility}%` }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.08 }}
            />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {match.tags.map((tag) => {
              const Icon = tagIcons[tag];
              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary text-xs text-secondary-foreground"
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  {tag}
                </span>
              );
            })}
          </div>

          {/* Match reasoning */}
          <div className="space-y-1.5 mb-4">
            {match.reasons.map((reason, j) => (
              <p key={j} className="text-xs text-muted-foreground flex items-start gap-2">
                <ArrowRight className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
                {reason}
              </p>
            ))}
          </div>

          {/* Intro suggestion */}
          <div className="rounded-xl bg-secondary/50 p-4 mb-4">
            <p className="text-xs text-muted-foreground italic leading-relaxed">"{match.intro}"</p>
          </div>

          {/* Action */}
          <div className="flex gap-2">
            <Button size="sm" className="rounded-xl text-xs gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" />
              Request Intro
            </Button>
            <Button size="sm" variant="ghost" className="rounded-xl text-xs text-muted-foreground">
              Not now
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default MatchesTab;
