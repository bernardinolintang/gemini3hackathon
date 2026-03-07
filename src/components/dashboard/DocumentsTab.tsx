import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Upload,
  CheckCircle,
  Tag,
  Eye,
  Trash2,
  Plus,
  File,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Doc {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  summary: string;
  themes: string[];
  learned: string[];
  activeForReasoning: boolean;
  includedInMatching: boolean;
}

const initialDocs: Doc[] = [
  {
    id: "1",
    name: "CV_2025.pdf",
    type: "PDF",
    size: "142 KB",
    uploadedAt: "2 days ago",
    summary:
      "BSc Psychology from UCL, 3 years in clinical research, strong qualitative methods background. Recent interest in design thinking workshops and UX bootcamp completion.",
    themes: ["Psychology", "Research Methods", "Career Transition", "UX Design"],
    learned: [
      "Strong qualitative research skills transferable to UX",
      "Academic background signals rigour and depth",
      "Recent UX bootcamp shows active transition effort",
    ],
    activeForReasoning: true,
    includedInMatching: true,
  },
  {
    id: "2",
    name: "LinkedIn_Summary.txt",
    type: "Text",
    size: "3 KB",
    uploadedAt: "5 days ago",
    summary:
      "Professional narrative emphasising curiosity, human behaviour understanding, and desire to apply psychology in product contexts.",
    themes: ["Professional Identity", "Human Behaviour", "Product Thinking"],
    learned: [
      "Positioning centres on curiosity and human insight",
      "Wants to bridge psychology and technology",
    ],
    activeForReasoning: true,
    includedInMatching: true,
  },
  {
    id: "3",
    name: "Journal_Reflections.md",
    type: "Markdown",
    size: "8 KB",
    uploadedAt: "1 week ago",
    summary:
      "Personal reflections on career uncertainty, imposter syndrome during transition, and excitement about finding a mentor in the design space.",
    themes: ["Self-reflection", "Imposter Syndrome", "Mentorship", "Growth"],
    learned: [
      "Emotional weight of career change is significant",
      "Mentorship is a high-priority need",
      "Responds well to encouragement alongside challenge",
    ],
    activeForReasoning: true,
    includedInMatching: false,
  },
];

const DocumentsTab = () => {
  const [docs, setDocs] = useState<Doc[]>(initialDocs);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) =>
    setExpandedId((prev) => (prev === id ? null : id));

  const toggleReasoning = (id: string) =>
    setDocs((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, activeForReasoning: !d.activeForReasoning } : d
      )
    );

  const toggleMatching = (id: string) =>
    setDocs((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, includedInMatching: !d.includedInMatching } : d
      )
    );

  const removeDoc = (id: string) =>
    setDocs((prev) => prev.filter((d) => d.id !== id));

  return (
    <div className="space-y-6">
      {/* Upload area */}
      <div className="glass rounded-2xl p-8 text-center border-dashed border-2 border-border hover:border-primary/30 transition-colors duration-300 cursor-pointer group">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
          <Upload className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-sans font-semibold text-foreground mb-1">
          Upload Documents
        </h3>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-4">
          CV, portfolio, journal entries, writing samples — anything that helps
          your AI understand you better.
        </p>
        <Button size="sm" className="rounded-xl text-xs gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          Choose Files
        </Button>
      </div>

      {/* Document list */}
      <div className="space-y-3">
        {docs.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            className="glass rounded-2xl overflow-hidden"
          >
            {/* Header row */}
            <button
              onClick={() => toggleExpand(doc.id)}
              className="w-full flex items-center gap-4 p-5 text-left hover:bg-secondary/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <File className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-sans font-medium text-sm text-foreground truncate">
                    {doc.name}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                    {doc.type}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {doc.size} · Uploaded {doc.uploadedAt}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {doc.activeForReasoning && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Reasoning
                  </span>
                )}
                {doc.includedInMatching && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Matching
                  </span>
                )}
              </div>
            </button>

            {/* Expanded details */}
            <AnimatePresence>
              {expandedId === doc.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 space-y-4 border-t border-border/50 pt-4">
                    {/* Summary */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-1.5 flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3" /> Summary
                      </h4>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {doc.summary}
                      </p>
                    </div>

                    {/* Themes */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                        <Tag className="w-3 h-3" /> Extracted Themes
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {doc.themes.map((theme) => (
                          <span
                            key={theme}
                            className="px-2.5 py-1 rounded-lg bg-secondary text-xs text-secondary-foreground"
                          >
                            {theme}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* What the AI learned */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3" /> What the AI learned
                      </h4>
                      <ul className="space-y-1.5">
                        {doc.learned.map((item, j) => (
                          <li
                            key={j}
                            className="text-xs text-muted-foreground flex items-start gap-2"
                          >
                            <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Toggles & actions */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <Button
                        size="sm"
                        variant={doc.activeForReasoning ? "default" : "outline"}
                        className="rounded-xl text-xs gap-1.5"
                        onClick={() => toggleReasoning(doc.id)}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {doc.activeForReasoning
                          ? "Active for Reasoning"
                          : "Enable for Reasoning"}
                      </Button>
                      <Button
                        size="sm"
                        variant={doc.includedInMatching ? "default" : "outline"}
                        className="rounded-xl text-xs gap-1.5"
                        onClick={() => toggleMatching(doc.id)}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        {doc.includedInMatching
                          ? "Included in Matching"
                          : "Enable for Matching"}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="rounded-xl text-xs text-destructive hover:text-destructive gap-1.5 ml-auto"
                        onClick={() => removeDoc(doc.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DocumentsTab;
