import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[100px]" />
      </div>
      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-display text-4xl sm:text-6xl font-medium text-gradient mb-6 leading-tight">
          Talk to your AI.
          <br />
          <span className="italic text-gradient-accent">Shape its soul.</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Let it remember you. Watch it find your people.
        </p>
        <button
          onClick={() => navigate("/chat")}
          className="group px-10 py-4 rounded-full bg-primary text-primary-foreground font-medium text-base transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="flex items-center gap-2">
            Begin your journey
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </button>
      </motion.div>
    </section>
  );
};

export default CTA;
