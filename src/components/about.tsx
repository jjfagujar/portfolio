import { GitHubIcon, LinkedInIcon, TwitterIcon, InstagramIcon, SparklesIcon } from "./icons"

const socialLinks = [
  { href: "https://github.com/jjfagujar", icon: GitHubIcon, label: "GitHub" },
  { href: "https://www.linkedin.com/in/jhoeritch-josephus-agujar-156037340/", icon: LinkedInIcon, label: "LinkedIn" },
  { href: "https://www.facebook.com/jhoeritch.agujar", icon: InstagramIcon, label: "Facebook" },
]

const skills = [
  "JavaScript",
  "React",
  "Next.js",
  "CSS",
  "C++",
  "C",
  "Figma",
  "Python",
  "Java",
  "HTML",
]

const databases = [
  "MySQL",
  "SQL",
]

const tools = [
  "NETBEANS",
  "GITHUB",
  "VS CODE",
  "Eclipse",
]

export function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-24">
          {/* Left Column - Sticky */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium flex items-center gap-2">
              <SparklesIcon className="w-4 h-4" />
              About Me
            </h2>
            <div className="flex gap-4 mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <p className="text-lg md:text-xl text-foreground leading-relaxed">
              I'm a 2nd year Bachelor of Science in Computer Science student at Ateneo de Davao University, passionate about web development, software engineering, and creating elegant solutions to complex problems.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              I specialize in <span className="text-foreground font-medium">frontend development</span> and have a strong foundation in <span className="text-foreground font-medium">full-stack development</span>. I'm particularly interested in <span className="text-foreground font-medium">React</span>, <span className="text-foreground font-medium">Next.js</span>, and modern web technologies that create responsive, user-friendly interfaces.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Beyond coding, I'm learning UI/UX design with Figma and continuously expanding my knowledge in computer science fundamentals through programming languages like C++, C, Python, and Java.
            </p>

            {/* Skills */}
            <div className="pt-8 space-y-8">
              <div>
                <h3 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium">
                  Languages & Frameworks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium">
                  Databases
                </h3>
                <div className="flex flex-wrap gap-2">
                  {databases.map((db) => (
                    <span
                      key={db}
                      className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded text-sm font-medium"
                    >
                      {db}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium">
                  Development Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded text-sm font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
