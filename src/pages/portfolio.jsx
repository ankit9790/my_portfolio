import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export function Portfolio() {
  const projects = [
    {
      title: "PepperPot - Food Ordering App",
      image: "/pepper-pot.png",
      tags: ["React", "Node.js", "MongoDB"],
      liveUrl: "https://pepperpotrestaurant.com",
      githubUrl: "#",
    },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeader title="Featured Projects" />

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <Card key={i}>
              <img src={project.image} alt={project.title} />
              <CardContent>
                <h3 className="text-xl font-bold">{project.title}</h3>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" asChild>
                    <a href={project.liveUrl} target="_blank">
                      Live
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.githubUrl} target="_blank">
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
