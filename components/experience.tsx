"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, MapPin, Award } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Experience() {
  const { t } = useLanguage()

  const experiences = [
    {
      title: t("experience.job1.title"),
      company: t("experience.job1.company"),
      period: t("experience.job1.period"),
      location: "Prague, Czech Republic",
      description: t("experience.job1.desc"),
      achievements: [
        t("experience.job1.achievement1"),
        t("experience.job1.achievement2"),
        t("experience.job1.achievement3"),
      ],
      impact: "35% increase in user engagement",
    },
    {
      title: t("experience.job2.title"),
      company: t("experience.job2.company"),
      period: t("experience.job2.period"),
      location: "Remote",
      description: t("experience.job2.desc"),
      achievements: [
        t("experience.job2.achievement1"),
        t("experience.job2.achievement2"),
        t("experience.job2.achievement3"),
      ],
      impact: "50% reduction in development time",
    },
    {
      title: t("experience.job3.title"),
      company: t("experience.job3.company"),
      period: t("experience.job3.period"),
      location: "Prague, Czech Republic",
      description: t("experience.job3.desc"),
      achievements: [
        t("experience.job3.achievement1"),
        t("experience.job3.achievement2"),
        t("experience.job3.achievement3"),
      ],
      impact: "20% improvement in conversion rates",
    },
  ]

  return (
    <section id="experience" className="py-24 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t("experience.title")}</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">{t("experience.description")}</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary to-primary/20" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-20">
                  <div className="absolute left-[26px] top-6 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-primary/80 border-4 border-background shadow-lg shadow-primary/50 z-10">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
                  </div>

                  <Card className="p-6 sm:p-8 bg-gradient-to-br from-card to-card/50 border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 group backdrop-blur-sm">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                            {exp.title}
                          </h3>
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Briefcase className="h-4 w-4 text-primary" />
                              <span className="font-semibold text-foreground">{exp.company}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className="self-start bg-primary/10 text-primary border-primary/20 px-4 py-1.5"
                        >
                          <Calendar className="h-3 w-3 mr-1.5" />
                          {exp.period}
                        </Badge>
                      </div>

                      <p className="text-muted-foreground leading-relaxed text-base">{exp.description}</p>

                      <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-lg px-4 py-3">
                        <Award className="h-5 w-5 text-primary" />
                        <span className="text-sm font-semibold text-primary">{exp.impact}</span>
                      </div>

                      <div className="space-y-2 pt-2">
                        <h4 className="text-sm font-semibold text-primary uppercase tracking-wide">
                          {t("experience.achievements")}
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start gap-3 group/item">
                              <span className="text-primary mt-1 font-bold group-hover/item:scale-125 transition-transform">
                                →
                              </span>
                              <span className="leading-relaxed">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
