import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiJavascript,
  SiRedux,
  SiGithub,
  SiLinkedin,
  SiGmail,
} from "react-icons/si";

export function Hero() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadResume = () => {
    setDownloading(true);
    // Opens the Google Drive resume link in a new tab
    window.open(
      "https://drive.google.com/file/d/1xhU_GaEdAsxxRn906_ewByJewy5UJqJg/view?usp=sharing",
      "_blank",
    );
    setTimeout(() => setDownloading(false), 2000);
  };

  const innerSkills = [
    { Icon: SiReact, color: "text-[#61DAFB]", delay: "0s" },
    { Icon: SiNodedotjs, color: "text-[#339933]", delay: "-7.5s" },
    { Icon: SiJavascript, color: "text-[#F7DF1E]", delay: "-11.25s" },
  ];

  const middleSkills = [
    { Icon: SiTailwindcss, color: "text-[#06B6D4]", delay: "-5s" },
    { Icon: SiMongodb, color: "text-[#47A248]", delay: "-10s" },
    { Icon: SiPostgresql, color: "text-[#4169E1]", delay: "-15s" },
    { Icon: SiRedux, color: "text-[#764ABC]", delay: "-20s" },
  ];

  const outerSkills = [{ Icon: SiGithub, color: "text-white", delay: "0s" }];

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.65_0.25_320_/_0.15),transparent_40%),radial-gradient(circle_at_bottom_left,oklch(0.7_0.2_200_/_0.15),transparent_40%)]" />

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-none">
              Hi, I&apos;m <span className="text-gradient">Ankit Yadav</span>
            </h1>

            <p className="text-2xl font-medium text-foreground/80 mb-6">
              Full Stack Developer
            </p>

            <p className="text-lg text-muted-foreground max-w-xl mb-10">
              Building modern, scalable, and visually engaging web applications
              with clean UI and efficient backend systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-10 justify-center lg:justify-start">
              <Button variant="neon" size="lg" asChild>
                <a href="#portfolio">View Projects</a>
              </Button>
              <Button
                variant="neon-outline"
                size="lg"
                onClick={handleDownloadResume}
              >
                View Resume
              </Button>
            </div>

            <AnimatePresence>
              {downloading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-3 glass p-4 rounded-2xl border-green-500/30 max-w-xs mx-auto lg:mx-0"
                >
                  <CheckCircle2 className="h-5 w-5 text-green-400" />
                  <span className="text-sm font-semibold text-green-400">
                    Opening resume...
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Social links */}
            <div className="flex gap-6 mt-10 justify-center lg:justify-start">
              <a
                href="https://github.com/ankit9790"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <SiGithub className="h-6 w-6 text-muted-foreground hover:text-white transition" />
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-yadav-a2a875276/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="h-6 w-6 text-muted-foreground hover:text-[#0A66C2] transition" />
              </a>
              <a href="mailto:ankity9790@gmail.com" aria-label="Gmail">
                <SiGmail className="h-6 w-6 text-muted-foreground hover:text-[#EA4335] transition" />
              </a>
            </div>
          </div>

          {/* RIGHT GALAXY */}
          <div className="relative w-full h-[500px] lg:h-[650px] flex items-center justify-center">
            {/* Core */}
            <div className="relative z-10">
              <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-neon-pink via-neon-purple to-neon-cyan p-1 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#020617]">
                  <img
                    src="/Ankit2.png"
                    alt="Ankit Yadav"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <OrbitRing
              items={innerSkills}
              className="animate-orbit-inner"
              size="p-2.5"
            />
            <OrbitRing
              items={middleSkills}
              className="animate-orbit-middle"
              size="p-3"
            />
            <OrbitRing
              items={outerSkills}
              className="animate-orbit-outer"
              size="p-3.5"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce glass p-2 rounded-full">
        <ArrowDown />
      </div>
    </section>
  );
}

function OrbitRing({ items, className, size }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {items.map((item, i) => (
        <div
          key={i}
          className={`absolute ${className}`}
          style={{ animationDelay: item.delay }}
        >
          <div
            className={`glass ${size} rounded-xl border border-white/10 bg-[#020617]/40 backdrop-blur-md shadow-lg`}
          >
            <item.Icon
              className={`h-6 w-6 ${item.color} drop-shadow-[0_0_8px_currentColor]`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
