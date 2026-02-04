"use client"

import { ExternalLinkIcon, BriefcaseIcon } from "./icons"

const experiences = [
  {
    period: "2023 — Present",
    title: "2nd Year Bachelor of Science in Computer Science",
    company: "Ateneo de Davao University",
    companyUrl: "https://addu.edu.ph",
    description:
      "Pursuing a degree in Computer Science with a focus on software development and emerging technologies. Actively engaged in coursework covering data structures, algorithms, web development, and software engineering principles.",
    skills: ["JavaScript", "React", "Next.js", "C++", "Python", "Java"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-24">
          {/* Left Column - Sticky */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium flex items-center gap-2">
              <BriefcaseIcon className="w-4 h-4" />
              Experience
            </h2>
            <p className="text-muted-foreground">
              My journey creating beautiful digital experiences.
            </p>
          </div>

          {/* Right Column - Timeline */}
          <div className="space-y-12">
            {experiences.map((exp) => (
              <div
                key={exp.period}
                className="group relative grid sm:grid-cols-[140px,1fr] gap-4 sm:gap-8 p-6 rounded hover:bg-secondary/30 transition-colors"
              >
                {/* Period */}
                <div className="text-sm text-muted-foreground">
                  {exp.period}
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-foreground font-medium">
                    {exp.title} ·{" "}
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      {exp.company}
                      <ExternalLinkIcon className="w-3 h-3" />
                    </a>
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resume Link */}
        <div className="mt-16 lg:ml-auto lg:max-w-[calc(100%-140px-6rem)]">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium group"
          >
            View Full Résumé
            <ExternalLinkIcon className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
