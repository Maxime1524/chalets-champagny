"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  transparent?: boolean
}

export function Header({ transparent = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const shouldBeTransparent = transparent && !isScrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldBeTransparent
          ? "bg-transparent text-white"
          : "bg-background/95 backdrop-blur-sm border-b border-border text-foreground"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-xl font-serif font-light tracking-wide hover:opacity-70 transition-opacity">
            Camillou et Pepegaston
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              Accueil
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2" aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-current/20">
            <div className="flex flex-col gap-6">
              <Link
                href="/"
                className="text-sm tracking-wide hover:opacity-70 transition-opacity"
                onClick={() => setMobileMenuOpen(false)}
              >
                Accueil
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
