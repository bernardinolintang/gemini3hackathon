import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Brain,
  FileText,
  Heart,
  Globe,
  Users,
  Clock,
  Settings,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Target,
} from "lucide-react";
import MatchesTab from "@/components/dashboard/MatchesTab";
import DocumentsTab from "@/components/dashboard/DocumentsTab";
import SoulTab from "@/components/dashboard/SoulTab";

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "memory", label: "Memory", icon: Brain },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "soul", label: "Soul", icon: Heart },
  { id: "world", label: "World", icon: Globe },
  { id: "matches", label: "Matches", icon: Users },
  { id: "scheduler", label: "Scheduler", icon: Clock },
  { id: "settings", label: "Settings", icon: Settings },
];

const HomeTab = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[
        { icon: Target, label: "Active Goals", value: "3", sub: "Career transition" },
        { icon: Sparkles, label: "Discoveries", value: "7", sub: "This week" },
        { icon: TrendingUp, label: "Match Confidence", value: "82%", sub: "↑ from 64%" },
      ].map((stat) => (
        <div key={stat.label} className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <stat.icon className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
          </div>
          <p className="text-3xl font-semibold text-foreground font-sans">{stat.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
        </div>
      ))}
    </div>

    <div className="glass rounded-2xl p-6">
      <h3 className="font-sans font-semibold text-foreground mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {[
          { text: "Your agent explored the psychology transition cluster", time: "2h ago" },
          { text: "New mentor match discovered — 87% compatibility", time: "5h ago" },
          { text: "Memory updated: career goals refined", time: "1d ago" },
          { text: "Document processed: CV analysis complete", time: "2d ago" },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
            <p className="text-sm text-foreground">{item.text}</p>
            <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MemoryTab = () => (
  <div className="space-y-4">
    {[
      { category: "About Me", items: ["28, based in London", "Background in psychology", "Considering career transition to UX research"] },
      { category: "Goals", items: ["Transition into tech/UX within 6 months", "Build a professional network in design thinking", "Find a mentor in product design"] },
      { category: "Values", items: ["Authenticity over networking", "Deep conversations over small talk", "Growth mindset"] },
      { category: "Communication Style", items: ["Prefers direct but warm communication", "Responds well to thoughtful questions", "Likes structured frameworks"] },
    ].map((section) => (
      <div key={section.category} className="glass rounded-2xl p-6">
        <h3 className="font-sans font-semibold text-foreground mb-3 flex items-center gap-2">
          <Brain className="w-4 h-4 text-primary" />
          {section.category}
        </h3>
        <ul className="space-y-2">
          {section.items.map((item, i) => (
            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
              <ChevronRight className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const PlaceholderTab = ({ title, icon: Icon }: { title: string; icon: typeof Home }) => (
  <div className="glass rounded-2xl p-12 text-center">
    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
      <Icon className="w-7 h-7 text-primary" />
    </div>
    <h3 className="font-display text-2xl font-medium text-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm max-w-md mx-auto">
      This section will be available soon. Your AI is already learning and preparing.
    </p>
  </div>
);

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeTab />;
      case "memory":
        return <MemoryTab />;
      case "matches":
        return <MatchesTab />;
      case "documents":
        return <DocumentsTab />;
      case "soul":
        return <SoulTab />;
      default: {
        const tab = tabs.find((t) => t.id === activeTab);
        return <PlaceholderTab title={tab?.label || ""} icon={tab?.icon || Home} />;
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-gradient">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-2">Your AI control tower</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar tabs */}
          <motion.div
            className="lg:w-56 flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <tab.icon className="w-4 h-4 flex-shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="flex-1 min-w-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
