import { MailIcon, GitHubIcon, LinkedInIcon, InstagramIcon, SendIcon, PhoneIcon } from "./icons"

const socialLinks = [
  { href: "https://www.facebook.com/jhoeritch.agujar", icon: MailIcon, label: "Facebook" },
  { href: "https://www.linkedin.com/in/jhoeritch-josephus-agujar-156037340/", icon: LinkedInIcon, label: "LinkedIn" },
  { href: "https://github.com/jjfagujar", icon: GitHubIcon, label: "GitHub" },
  { href: "https://instagram.com", icon: InstagramIcon, label: "Instagram" },
]

const contactMethods = [
  { type: "Gmail", value: "[Your Gmail]" },
  { type: "Globe", value: "09773175805" },
  { type: "Smart", value: "09474841876" },
]

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-24">
          {/* Left Column */}
          <div>
            <h2 className="text-sm text-primary tracking-wider mb-4 uppercase font-medium flex items-center gap-2">
              <SendIcon className="w-4 h-4" />
              Get in Touch
            </h2>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <p className="text-2xl md:text-3xl text-foreground font-light leading-relaxed text-pretty">
              Have a project in mind or just want to chat? I'd love to hear from you!
            </p>

            <a
              href="mailto:[Your Gmail]"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded font-medium hover:opacity-90 transition-all hover:shadow-lg"
            >
              <MailIcon className="w-5 h-5" />
              Send Email
            </a>

            <div className="pt-8 border-t border-border/30 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Contact Methods
                </p>
                <div className="space-y-2">
                  {contactMethods.map((method) => (
                    <p key={method.type} className="text-sm text-foreground flex items-center gap-2">
                      <span className="font-medium text-primary">{method.type}:</span>
                      {method.value}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Find me elsewhere
                </p>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
                    >
                      {social.icon({ className: "w-4 h-4" })}
                      <span className="text-sm">{social.label}</span>
                    </a>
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
