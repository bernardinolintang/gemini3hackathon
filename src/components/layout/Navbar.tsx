import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, LayoutDashboard, Globe } from "lucide-react";

const navItems = [
  { path: "/chat", label: "Chat", icon: MessageCircle },
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/world", label: "World", icon: Globe },
];

const Navbar = () => {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-primary animate-glow-pulse" />
          </div>
          <span className="font-sans font-semibold text-foreground text-lg tracking-tight">
            Nexus
          </span>
        </Link>

        {!isLanding && (
          <div className="flex items-center gap-1 glass rounded-full px-2 py-1.5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <item.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        )}

        {isLanding && (
          <div className="flex items-center gap-3">
            <Link
              to="/chat"
              className="px-5 py-2 rounded-full glass text-sm font-medium text-foreground transition-all duration-300 hover:bg-secondary/80"
            >
              Sign in
            </Link>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
