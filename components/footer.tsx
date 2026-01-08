import { Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-light tracking-wide mb-4">Chalets Champagny</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Location de chalets de charme à Champagny-en-Vanoise
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium tracking-wide mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="text-sm text-primary-foreground/80">Champagny-en-Vanoise</li>
              <li className="text-sm text-primary-foreground/80">73350 Savoie, France</li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary-foreground/60" />
                <a
                  href="mailto:contact@chalets-champagny.fr"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  contact@chalets-champagny.fr
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary-foreground/60" />
                <a
                  href="tel:+33123456789"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  +33 1 23 45 67 89
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-medium tracking-wide mb-4">Informations</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Conditions générales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/60 text-center">
            © 2026 Chalets Champagny. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
