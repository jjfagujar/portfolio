"use client"

import React from "react"

const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault()
  const href = e.currentTarget.getAttribute("href")
  if (href) {
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }
}

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-12 lg:px-24 relative overflow-hidden pt-20 sm:pt-0">
      <div className="max-w-4xl relative">
        <p className="text-primary text-xs sm:text-sm mb-4 tracking-wider font-medium">
          Hello, I'm
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
          <span className="text-balance">Jhoeritch Josephus F. Agujar</span>
        </h1>
        <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-muted-foreground mb-6 sm:mb-8 font-light">
          <span className="text-pretty">
            <span className="italic text-primary">Creative developer</span>{" "}
            crafting beautiful digital experiences.
          </span>
        </h2>
        <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-8 sm:mb-12">
          I'm passionate about creating delightful, accessible interfaces that 
          blend thoughtful design with elegant code.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
          <a 
            href="#projects"
            onClick={handleSmoothScroll}
            className="inline-flex items-center justify-center sm:justify-start gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-3.5 rounded font-medium hover:opacity-90 transition-all hover:shadow-lg w-full sm:w-auto"
          >
            View My Work
          </a>
          <a 
            href="#contact"
            onClick={handleSmoothScroll}
            className="inline-flex items-center justify-center sm:justify-start gap-2 border-2 border-primary px-6 sm:px-8 py-3 sm:py-3.5 rounded font-medium hover:bg-primary/10 transition-all w-full sm:w-auto"
          >
            Say Hello
          </a>
        </div>
      </div>
    </section>
  )
}
