import { Card } from "@/components/ui/card"
import { Lightbulb, Sparkles, TrendingUp, Users } from "lucide-react"
;("use client")
import { useLanguage } from "@/lib/language-context"

export function About() {
  const { t } = useLanguage()

  const highlights = [
    {
      icon: Lightbulb,
      title: t("about.highlight1.title"),
      description: t("about.highlight1.desc"),
    },
    {
      icon: Sparkles,
      title: t("about.highlight2.title"),
      description: t("about.highlight2.desc"),
    },
    {
      icon: TrendingUp,
      title: t("about.highlight3.title"),
      description: t("about.highlight3.desc"),
    },
    {
      icon: Users,
      title: t("about.highlight4.title"),
      description: t("about.highlight4.desc"),
    },
  ]

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t("about.title")}</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">{t("about.description")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item) => (
            <Card
              key={item.title}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <item.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8 sm:p-12 bg-gradient-to-br from-card to-secondary/20 border-border">
          <h3 className="text-2xl font-bold mb-6">{t("about.journey.title")}</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
              <div>
                <h4 className="font-semibold mb-2">{t("about.journey1.title")}</h4>
                <p className="text-muted-foreground leading-relaxed">{t("about.journey1.desc")}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
              <div>
                <h4 className="font-semibold mb-2">{t("about.journey2.title")}</h4>
                <p className="text-muted-foreground leading-relaxed">{t("about.journey2.desc")}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
              <div>
                <h4 className="font-semibold mb-2">{t("about.journey3.title")}</h4>
                <p className="text-muted-foreground leading-relaxed">{t("about.journey3.desc")}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
