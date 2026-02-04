export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-6 sm:py-8 px-4 sm:px-6 md:px-12 lg:px-24 border-t border-border/30">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-muted-foreground">
          © {currentYear} Jhoeritch Josephus F. Agujar. All rights reserved.
        </p>
        <nav className="flex items-center gap-4 sm:gap-6">
          <a
            href="#"
            className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Imprint
          </a>
          <a
            href="#"
            className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Privacy
          </a>
        </nav>
      </div>
    </footer>
  )
}
