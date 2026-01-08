import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChaletCard } from "@/components/chalet-card"

const featuredChalets = [
  {
    id: "chalet-pepe-gaston",
    name: "Chalet Pepe & Gaston",
    location: "Champagny-en-Vanoise",
    description:
      "Chalet de charme alliant authenticité savoyarde et confort moderne. Un refuge paisible pour vos séjours en montagne.",
    imageUrl: "/images/pepe-gaston-chalet.png",
  },
  {
    id: "chalet-camillou",
    name: "Chalet Camillou",
    location: "Champagny-en-Vanoise",
    description: "Élégance et quiétude au cœur des Alpes. Un cocon chaleureux avec vue imprenable sur les sommets.",
    imageUrl: "/images/camillou-champagny-en-vanoise-0001.jpg",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header transparent />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/luxury-alpine-chalet-mountains-snow-panoramic-view.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light mb-6 text-balance">
            Chalets de charme
            <br />à Champagny-en-Vanoise
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            Réservez en direct – sans frais de plateforme
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-8 text-foreground text-balance">
            Location en direct avec le propriétaire
          </h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              Profitez d'une expérience de location sans intermédiaire. En réservant directement, vous bénéficiez de
              tarifs plus avantageux qu'sur les plateformes traditionnelles et d'un contact privilégié avec le
              propriétaire.
            </p>
            <p>
              Nos chalets de charme à Champagny-en-Vanoise vous offrent confort, authenticité et intimité au cœur des
              Alpes, pour des séjours inoubliables en famille ou entre amis.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-foreground text-balance">
              Nos chalets
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-lg">
              Découvrez nos deux chalets d'exception, soigneusement aménagés pour vous offrir confort et tranquillité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {featuredChalets.map((chalet) => (
              <ChaletCard key={chalet.id} {...chalet} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div
              className="aspect-[4/5] bg-cover bg-center rounded-sm"
              style={{ backgroundImage: "url('/luxury-alpine-chalet-interior-living-room-fireplac.jpg')" }}
            />

            <div className="space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground text-balance">
                L'art de vivre alpin
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                <p>
                  <strong className="text-foreground">Nature.</strong> Nichés au cœur de Champagny-en-Vanoise, nos
                  chalets vous offrent un accès privilégié aux paysages alpins préservés. Randonnées, ski et panoramas à
                  couper le souffle vous attendent à chaque saison.
                </p>
                <p>
                  <strong className="text-foreground">Confort.</strong> Profitez d'intérieurs chaleureux où
                  l'authenticité savoyarde rencontre le confort moderne. Chaque détail a été pensé pour votre bien-être
                  et votre détente.
                </p>
                <p>
                  <strong className="text-foreground">Intimité.</strong> Nos chalets vous garantissent calme et
                  sérénité. Un refuge privatif où vous pourrez vous ressourcer en toute tranquillité, loin de
                  l'agitation quotidienne.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
