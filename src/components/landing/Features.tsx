import { motion } from "framer-motion";
import { Brain, FileText, Heart, Globe, Clock, Users } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Living Memory",
    description: "Your AI remembers every conversation, builds understanding over time, and evolves with you.",
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description: "Upload your CV, portfolio, or journal. The AI extracts meaning and uses it to understand you deeply.",
  },
  {
    icon: Heart,
    title: "Soul Layer",
    description: "Shape how your AI relates to you. Define its tone, challenge level, and emotional posture.",
  },
  {
    icon: Globe,
    title: "World of Agents",
    description: "Your agent explores a living ecosystem — discovering people, communities, and opportunities.",
  },
  {
    icon: Clock,
    title: "Proactive & Persistent",
    description: "The AI doesn't wait. It checks in, follows up, and keeps exploring on your behalf.",
  },
  {
    icon: Users,
    title: "Curated Matches",
    description: "Not search. Not swiping. AI-curated introductions based on who you actually are.",
  },
];

const Features = () => {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Six pillars
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-gradient leading-tight">
            A social operating system
            <br />
            <span className="italic text-gradient-accent">powered by AI agents</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group p-8 rounded-2xl glass transition-all duration-500 hover:bg-secondary/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-sans text-lg font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
