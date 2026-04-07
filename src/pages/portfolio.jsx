import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: "Weather App",
      description:
        "A responsive weather app with real-time data, city search, GPS auto-location, 7-day forecast, temperature chart, and automatic day/night theme.",
      image: null,
      tags: ["React.js", "JavaScript", "Chart.js", "Open-Meteo API", "GitHub"],
      liveUrl: "https://weahter-app-seven.vercel.app/",
      githubUrl: "#",
    },
    {
      title: "Finance Management App",
      description:
        "A personal finance tracker with expense categorization, visual charts, and a clean dashboard for managing your budget efficiently.",
      image: null,
      tags: [
        "React 18",
        "Vite",
        "Tailwind CSS",
        "Recharts",
        "React Router",
        "Lucide React",
      ],
      liveUrl: "https://expense-tracker-ten-sand.vercel.app/",
      githubUrl: "#",
    },
  ];

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-pink/10 blur-[120px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of my recent work, blending technical excellence with clean, user-friendly experiences."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <Card
              key={i}
              className="group relative overflow-hidden rounded-3xl border border-white/10 flex flex-col"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image / Placeholder */}
              <div className="relative overflow-hidden h-52 bg-gradient-to-br from-neon-purple/20 via-neon-pink/10 to-neon-cyan/20 flex items-center justify-center rounded-t-3xl">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 opacity-40">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-neon-cyan" />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Preview available on live link
                    </span>
                  </div>
                )}

                {/* Hover overlay with buttons */}
                <div
                  className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-4 transition-opacity duration-300 ${
                    hoveredIndex === i ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Button variant="neon" size="sm" asChild className="gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  {project.githubUrl !== "#" && (
                    <Button
                      variant="neon-outline"
                      size="sm"
                      asChild
                      className="gap-2"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              <CardContent className="pt-5 pb-6 flex flex-col flex-1 gap-3">
                <h3 className="text-xl font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="text-xs font-medium px-3 py-1 rounded-full glass border border-white/10 text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 mt-4">
                  <Button
                    variant="neon"
                    size="sm"
                    asChild
                    className="flex-1 gap-2"
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  {project.githubUrl !== "#" && (
                    <Button
                      variant="neon-outline"
                      size="sm"
                      asChild
                      className="flex-1 gap-2"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
