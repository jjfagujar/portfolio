"use client"

import { ExternalLinkIcon, GitHubIcon, StarIcon, SparklesIcon } from "./icons"
import { useState } from "react"

const projects = [
  {
    title: "final",
    description:
      "A comprehensive JavaScript project showcasing core development skills and practical implementation of web technologies. Demonstrates proficiency in frontend and backend integration.",
    tags: ["JavaScript", "TypeScript", "CSS", "HTML"],
    link: "https://github.com/jjfagujar/final",
    github: "https://github.com/jjfagujar/final",
    image: "/projects/final.jpg",
    featured: true,
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website built with Next.js and Tailwind CSS. Features smooth animations, dark mode toggle, and optimized for all devices with seamless navigation.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    link: "https://github.com/jjfagujar/portfolio",
    github: "https://github.com/jjfagujar/portfolio",
    image: "/projects/portfolio.jpg",
    featured: true,
  },
  {
    title: "Color Palette Generator",
    description:
      "An open-source collaboration project that generates beautiful, harmonious color palettes for design projects. Features multiple generation algorithms and export capabilities.",
    tags: ["JavaScript", "TypeScript", "CSS", "Web Design"],
    link: "https://github.com/JhohnEstrella/Color-Palette-Generator",
    github: "https://github.com/JhohnEstrella/Color-Palette-Generator",
    image: "/projects/color-palette.jpg",
    featured: false,
  },
  {
    title: "jjfagujar",
    description:
      "Personal GitHub profile repository containing documentation, bio information, and links to all projects and repositories.",
    tags: ["GitHub", "Documentation", "Profile"],
    link: "https://github.com/jjfagujar/jjfagujar",
    github: "https://github.com/jjfagujar/jjfagujar",
    image: "/projects/github-profile.jpg",
    featured: false,
  },
]

export function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium">
            Selected Work
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            A curated collection of projects I've poured my heart into, from beautiful 
            design systems to thoughtful applications.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <div
                key={project.title}
                className="group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    index % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Project Image */}
                  <div
                    className={`relative aspect-video bg-card rounded overflow-hidden border border-border/50 shadow-xl shadow-primary/5 ${
                      index % 2 === 1 ? "lg:col-start-2" : ""
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-transparent" />
                    <div
                      className={`absolute inset-0 bg-primary/5 transition-opacity duration-300 ${
                        hoveredIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>

                  {/* Project Info */}
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 pt-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
                      >
                        View Project <ExternalLinkIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <GitHubIcon className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-8">
            More Projects
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects
              .filter((p) => !p.featured)
              .map((project) => (
                <div
                  key={project.title}
                  className="group p-6 bg-card rounded border border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all cursor-pointer"
                  onClick={() => window.open(project.link, '_blank')}
                >
                  <div className="flex items-start justify-end mb-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(project.github, '_blank')
                        }}
                        className="text-muted-foreground hover:text-primary transition-colors p-1"
                        aria-label="View on GitHub"
                      >
                        <GitHubIcon className="w-5 h-5" />
                      </button>
                      <ExternalLinkIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                  <h4 className="text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-primary/70 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
