import { SectionHeader } from "@/components/ui/section-header";
import { ProfilePhoto } from "@/components/ui/profile-photo";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-pink/10 blur-[120px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Profile Image */}
          <ProfilePhoto
            src="/Ankit_profile.jpeg"
            alt="Ankit Yadav - Full Stack Developer"
          />

          {/* About Content */}
          <div className="text-center lg:text-left">
            <SectionHeader
              title="About Me"
              subtitle="A passionate Full Stack Developer fresher focused on creating clean, scalable, and user-friendly web applications. Skilled in React, Node.js, Express, MongoDB, PostgreSQL, and Java, with hands-on experience building responsive UIs from Figma designs."
              className="mb-8 lg:mx-0 lg:text-left"
              animate={false}
            />

            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              I enjoy working across both frontend and backend, developing
              RESTful APIs with JWT authentication, and following best practices
              like OOP, DSA, DBMS, and clean architecture patterns. My goal is
              to continuously improve my skills and deliver reliable,
              production-ready solutions.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-gradient">
            Professional Journey
          </h2>

          <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neon-purple/50 before:to-transparent">
            {[
              {
                year: "Apr 2025 – aug 2025",
                role: "Full-Stack Developer intern",
                company: "TechnoHacks EduTech",
                desc: "Developed responsive full-stack applications using React.js and Node.js, focusing on clean UI, scalability, and performance.Implemented secure REST APIs with authentication, reusable components, and efficient state management.Worked in an Agile setup, contributing to collaborative development, code reviews, and continuous improvement.",
              },
              {
                year: "Oct 2025 - Dec 2025",
                role: "Customer Support Executive",
                company: "Airvincible",
                desc: "Worked in Swiggy customer support, developing strong communication, problem-solving, and time-management skills while handling high-volume customer interactions.",
              },
            ].map((exp, i) => (
              <div
                key={i}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-background shadow-[0_0_15px_rgba(168,85,247,0.5)] z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <div className="w-3 h-3 rounded-full bg-neon-purple" />
                </div>

                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-3xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-neon-cyan">
                      {exp.year}
                    </span>
                    <span className="text-xs font-medium px-2 py-1 rounded-full glass border-white/10">
                      {exp.company}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
