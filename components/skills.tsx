"use client"

import { useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Palette, Brain, Wrench, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Skills() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const skillCategories = [
    {
      name: "Product Owner",
      icon: Briefcase,
      color: "from-blue-500 to-indigo-500",
      skills: ["Agile/Scrum", "Product Strategy", "Roadmapping", "Stakeholder Management", "Data Analysis"],
    },
    {
      name: "UX Design",
      icon: Palette,
      color: "from-purple-500 to-pink-500",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems", "Wireframing", "Usability Testing"],
    },
    {
      name: "AI & Innovation",
      icon: Brain,
      color: "from-pink-500 to-rose-500",
      skills: ["ChatGPT", "Midjourney", "AI-UX Integration", "Prompt Engineering", "v0", "Claude"],
    },
    {
      name: "IT Skills & Tools",
      icon: Wrench,
      color: "from-cyan-500 to-blue-500",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS", "Git", "Responsive Design"],
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="py-24 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">{t("skills.subtitle")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t("skills.title")}</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">{t("skills.description")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={category.name}
                className="group relative bg-gradient-to-br from-card to-card/50 border border-border hover:border-primary/30 rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1"
                style={{
                  animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : "none",
                }}
              >
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color} rounded-t-2xl`} />

                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{category.name}</h3>
                </div>

                {/* Skills list */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-secondary/50 hover:bg-secondary border border-border/50 px-3 py-1.5 text-sm font-medium transition-all hover:scale-105 hover:border-primary/30"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
