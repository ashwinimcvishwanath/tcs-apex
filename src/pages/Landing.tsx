import { motion } from "framer-motion";
import { Code, Zap, MessageSquare, Save, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router";

export default function Landing() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate("/generator");
    } else {
      navigate("/auth");
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-10 p-6"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            className="neo-brutal bg-primary p-4 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/")}
          >
            <h1 className="text-2xl font-bold text-primary-foreground neo-brutal-text">
              CODE.AI
            </h1>
          </motion.div>
          
          <Button
            onClick={handleGetStarted}
            disabled={isLoading}
            className="neo-brutal neo-brutal-hover neo-brutal-active bg-accent text-accent-foreground neo-brutal-text px-8 py-4 text-lg"
          >
            {isAuthenticated ? "DASHBOARD" : "GET STARTED"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <motion.h1
                  className="text-6xl lg:text-8xl font-bold neo-brutal-text neo-brutal-shadow leading-none"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  GENERATE
                  <br />
                  <span className="text-primary">PYTHON</span>
                  <br />
                  CODE
                </motion.h1>
                
                <motion.p
                  className="text-xl font-semibold text-muted-foreground max-w-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  AI-POWERED CODE SNIPPET GENERATOR THAT UNDERSTANDS YOUR NATURAL LANGUAGE REQUESTS
                </motion.p>
              </div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Button
                  onClick={handleGetStarted}
                  disabled={isLoading}
                  className="neo-brutal neo-brutal-hover neo-brutal-active bg-primary text-primary-foreground neo-brutal-text px-12 py-6 text-xl"
                >
                  <Sparkles className="mr-3 h-6 w-6" />
                  START CODING
                </Button>
                
                <Button
                  variant="outline"
                  className="neo-brutal neo-brutal-hover neo-brutal-active bg-secondary text-secondary-foreground neo-brutal-text px-12 py-6 text-xl"
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  LEARN MORE
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Column - Code Preview */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="neo-brutal-panel p-8 bg-card text-card-foreground">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-6">
                    <Code className="h-6 w-6" />
                    <span className="font-bold neo-brutal-text">LIVE PREVIEW</span>
                  </div>
                  
                  <div className="code-block p-6 font-mono text-sm">
                    <div className="text-accent"># Request: "Create a function to sort a list"</div>
                    <br />
                    <div className="text-primary">def</div> <span className="text-white">sort_list</span><span className="text-accent">(</span><span className="text-white">items</span><span className="text-accent">):</span>
                    <br />
                    <div className="ml-4 text-muted">"""Sort a list in ascending order"""</div>
                    <br />
                    <div className="ml-4"><span className="text-primary">return</span> <span className="text-white">sorted</span><span className="text-accent">(</span><span className="text-white">items</span><span className="text-accent">)</span></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-5xl font-bold text-center neo-brutal-text neo-brutal-shadow mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            BRUTAL FEATURES
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MessageSquare,
                title: "CONVERSATIONAL",
                description: "CHAT WITH AI TO REFINE YOUR CODE",
                color: "bg-primary",
              },
              {
                icon: Code,
                title: "INSTANT CODE",
                description: "GET PYTHON SNIPPETS IN SECONDS",
                color: "bg-accent",
              },
              {
                icon: Save,
                title: "SAVE & ORGANIZE",
                description: "KEEP YOUR FAVORITE SNIPPETS",
                color: "bg-secondary",
              },
              {
                icon: Zap,
                title: "POWERED BY AI",
                description: "GEMINI AI UNDERSTANDS CONTEXT",
                color: "bg-muted",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className={`neo-brutal ${feature.color} text-foreground p-8 transform rotate-1 hover:rotate-0 transition-transform`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <feature.icon className="h-12 w-12 mb-4" />
                <h3 className="text-xl font-bold neo-brutal-text mb-2">
                  {feature.title}
                </h3>
                <p className="font-semibold">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="neo-brutal-panel bg-primary text-primary-foreground p-12"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold neo-brutal-text mb-6">
              READY TO CODE FASTER?
            </h2>
            <p className="text-xl font-semibold mb-8">
              JOIN THOUSANDS OF DEVELOPERS USING AI TO ACCELERATE THEIR WORKFLOW
            </p>
            <Button
              onClick={handleGetStarted}
              disabled={isLoading}
              className="neo-brutal neo-brutal-hover neo-brutal-active bg-accent text-accent-foreground neo-brutal-text px-16 py-6 text-2xl"
            >
              <Sparkles className="mr-3 h-8 w-8" />
              START NOW - IT'S FREE
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t-4 border-black">
        <div className="max-w-7xl mx-auto text-center">
          <div className="neo-brutal bg-muted text-muted-foreground p-6 inline-block">
            <p className="font-bold neo-brutal-text">
              BUILT WITH BRUTAL EFFICIENCY BY VLY.AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}