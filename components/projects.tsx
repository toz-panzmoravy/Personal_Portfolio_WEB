"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ExternalLink, Github, X, ZoomIn, Star } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

interface Project {
  title: string
  description: string
  image: string
  tags: string[]
  liveUrl: string
  githubUrl: string
  detailedDescription: string
  features: string[]
  technologies: string[]
  screenshots: string[]
  videoUrl?: string
  featured?: boolean
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const { t } = useLanguage()

  const projects: Project[] = [
    {
      title: "AI-Enhanced E-Commerce Platform",
      description:
        "Modern e-commerce solution with AI-powered product recommendations and personalized user experiences.",
      image: "/modern-ecommerce-dashboard.png",
      tags: ["Next.js", "React", "AI Integration", "UX Design"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      detailedDescription:
        "A comprehensive e-commerce platform that leverages artificial intelligence to provide personalized shopping experiences. The system analyzes user behavior, preferences, and purchase history to deliver tailored product recommendations, resulting in a 35% increase in conversion rates.",
      features: [
        "AI-powered product recommendations based on user behavior",
        "Real-time inventory management with predictive restocking",
        "Advanced search with natural language processing",
        "Personalized user dashboards with purchase history",
        "Integrated payment processing with multiple providers",
        "Responsive design optimized for all devices",
      ],
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "OpenAI API", "Stripe", "PostgreSQL"],
      screenshots: ["/modern-ecommerce-dashboard.png", "/task-management-interface.png"],
    },
    {
      title: "Task Management Dashboard",
      description: "Intuitive project management tool with real-time collaboration features.",
      image: "/task-management-interface.png",
      tags: ["React", "TypeScript", "Tailwind CSS", "Real-time"],
      liveUrl: "#",
      githubUrl: "#",
      detailedDescription:
        "A powerful task management platform designed for remote teams. Features real-time collaboration, drag-and-drop task organization, and comprehensive project tracking. Built with a focus on intuitive UX and seamless team coordination.",
      features: [
        "Real-time collaboration with WebSocket integration",
        "Drag-and-drop task organization with Kanban boards",
        "Team member assignment and workload visualization",
        "Time tracking and productivity analytics",
        "Custom workflows and automation rules",
        "Mobile-responsive interface for on-the-go management",
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "WebSocket", "Node.js", "MongoDB", "Redis"],
      screenshots: ["/task-management-interface.png", "/design-system-components.png"],
    },
    {
      title: "Design System & Component Library",
      description: "Comprehensive design system with reusable components, built with accessibility in mind.",
      image: "/design-system-components.png",
      tags: ["React", "Storybook", "Accessibility", "Design Tokens"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      detailedDescription:
        "A complete design system and component library that ensures consistency across multiple products. Built with accessibility as a core principle, featuring WCAG 2.1 AA compliance and comprehensive documentation.",
      features: [
        "50+ production-ready React components",
        "Full accessibility compliance (WCAG 2.1 AA)",
        "Comprehensive Storybook documentation",
        "Design tokens for consistent theming",
        "Dark mode support out of the box",
        "Automated visual regression testing",
      ],
      technologies: ["React", "TypeScript", "Storybook", "CSS-in-JS", "Jest", "Chromatic"],
      screenshots: ["/design-system-components.png", "/analytics-dashboard-dark.jpg"],
    },
    {
      title: "Analytics & Insights Platform",
      description: "Data visualization dashboard with interactive charts and real-time metrics.",
      image: "/analytics-dashboard-dark.jpg",
      tags: ["Next.js", "D3.js", "Data Viz", "API Integration"],
      liveUrl: "#",
      githubUrl: "#",
      detailedDescription:
        "An advanced analytics platform that transforms complex data into actionable insights. Features interactive visualizations, real-time data updates, and customizable dashboards tailored to different user roles.",
      features: [
        "Interactive data visualizations with D3.js",
        "Real-time metrics and live data updates",
        "Customizable dashboards for different user roles",
        "Export functionality for reports and presentations",
        "Advanced filtering and data segmentation",
        "Predictive analytics with trend forecasting",
      ],
      technologies: ["Next.js", "D3.js", "Chart.js", "TypeScript", "REST API", "PostgreSQL", "Redis"],
      screenshots: ["/analytics-dashboard-dark.jpg", "/ai-content-editor.jpg"],
    },
    {
      title: "AI Content Generator",
      description: "Creative tool that assists with content creation using AI, with human oversight.",
      image: "/ai-content-editor.jpg",
      tags: ["AI/ML", "React", "OpenAI", "UX Research"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      detailedDescription:
        "An innovative content creation platform that combines AI capabilities with human creativity. The tool assists writers and marketers in generating high-quality content while maintaining editorial control and brand voice consistency.",
      features: [
        "AI-assisted content generation with multiple models",
        "Brand voice customization and tone adjustment",
        "SEO optimization suggestions and keyword analysis",
        "Multi-language support for global content",
        "Collaborative editing with version control",
        "Content performance analytics and A/B testing",
      ],
      technologies: ["React", "Next.js", "OpenAI API", "TypeScript", "TipTap Editor", "PostgreSQL"],
      screenshots: ["/ai-content-editor.jpg", "/portfolio-website-dark.jpg"],
    },
    {
      title: "Portfolio & Blog Platform",
      description: "Modern portfolio template with integrated blog, optimized for performance and SEO.",
      image: "/portfolio-website-dark.jpg",
      tags: ["Next.js", "MDX", "SEO", "Performance"],
      liveUrl: "#",
      githubUrl: "#",
      detailedDescription:
        "A high-performance portfolio and blog platform built with Next.js. Features server-side rendering, optimized images, and excellent SEO capabilities. Designed for developers and creatives who want to showcase their work professionally.",
      features: [
        "Server-side rendering for optimal performance",
        "MDX support for rich blog content",
        "Automatic image optimization and lazy loading",
        "SEO-optimized with meta tags and structured data",
        "Dark mode with smooth transitions",
        "RSS feed and sitemap generation",
      ],
      technologies: ["Next.js 15", "MDX", "TypeScript", "Tailwind CSS", "Vercel", "ContentLayer"],
      screenshots: ["/portfolio-website-dark.jpg", "/modern-ecommerce-dashboard.png"],
    },
  ]

  const reorderedProjects = [...projects, ...projects, ...projects]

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

  useEffect(() => {
    if (!isVisible) return

    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationId: number
    let scrollPosition = 0
    const scrollSpeed = 0.5

    const animate = () => {
      if (!isPaused) {
        scrollPosition += scrollSpeed
        if (scrollPosition >= scrollContainer.scrollWidth / 3) {
          scrollPosition = 0
        }
        scrollContainer.scrollLeft = scrollPosition
      }
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [isVisible, isPaused])

  return (
    <>
      <section ref={sectionRef} id="projects" className="py-24 sm:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t("projects.title")}</h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">{t("projects.description")}</p>
          </div>
        </div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto px-4 pb-4 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent hover:scrollbar-thumb-primary/50"
            style={{ scrollBehavior: "auto" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {reorderedProjects.map((project, index) => (
              <Card
                key={`${project.title}-${index}`}
                className={`group flex-shrink-0 w-[400px] overflow-hidden bg-card border-border hover:border-cyan-400/50 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-cyan-400/20 hover:-translate-y-2 ${
                  project.featured ? "ring-2 ring-cyan-400/30" : ""
                }`}
                onClick={() => setSelectedProject(project)}
              >
                {project.featured && (
                  <div className="absolute top-4 right-4 z-10 bg-cyan-400/90 text-background px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-current" />
                    FEATURED
                  </div>
                )}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-sm font-semibold text-cyan-400 bg-background/80 px-4 py-2 rounded-full backdrop-blur-sm">
                      {t("projects.clickDetails")}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-xl border-cyan-400/20">
          {selectedProject && (
            <>
              <DialogHeader className="space-y-3">
                <DialogTitle className="text-3xl font-bold pr-8 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  {selectedProject.title}
                </DialogTitle>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </DialogHeader>

              <div className="space-y-8 mt-4">
                <div
                  className="relative overflow-hidden rounded-xl aspect-video cursor-zoom-in group shadow-2xl shadow-primary/10 border border-primary/10"
                  onClick={() => setLightboxImage(selectedProject.image)}
                >
                  <img
                    src={selectedProject.image || "/placeholder.svg"}
                    alt={selectedProject.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-primary/90 text-primary-foreground px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
                      <ZoomIn className="h-4 w-4" />
                      <span className="text-sm font-medium">Click to enlarge</span>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-xl p-6 border border-primary/10">
                  <h3 className="text-xl font-semibold mb-3 text-primary">{t("projects.modal.about")}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{selectedProject.detailedDescription}</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="h-1 w-8 bg-primary rounded-full"></span>
                    {t("projects.modal.features")}
                  </h3>
                  <div className="grid gap-3">
                    {selectedProject.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 bg-card/50 p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                      >
                        <span className="text-primary mt-0.5 font-bold text-lg">✓</span>
                        <span className="leading-relaxed text-foreground/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="h-1 w-8 bg-accent rounded-full"></span>
                    {t("projects.modal.technologies")}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="bg-accent/10 border-accent/30 text-accent-foreground px-4 py-2 text-sm font-medium hover:bg-accent/20 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <span className="h-1 w-8 bg-primary rounded-full"></span>
                    {t("projects.modal.screenshots")}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.screenshots.map((screenshot, i) => (
                      <div
                        key={i}
                        className="relative overflow-hidden rounded-lg aspect-video cursor-zoom-in group border border-primary/10 shadow-lg hover:shadow-xl hover:shadow-primary/10 transition-all"
                        onClick={() => setLightboxImage(screenshot)}
                      >
                        <img
                          src={screenshot || "/placeholder.svg"}
                          alt={`Screenshot ${i + 1}`}
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ZoomIn className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border/50">
                  <Button
                    className="flex-1 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all text-base py-6"
                    asChild
                  >
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-5 w-5 mr-2" />
                      {t("projects.modal.viewLive")}
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent border-primary/30 hover:bg-primary/10 text-base py-6"
                    asChild
                  >
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-5 w-5 mr-2" />
                      {t("projects.modal.viewGithub")}
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!lightboxImage} onOpenChange={() => setLightboxImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-background/95 backdrop-blur-xl border-cyan-400/20">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-50 rounded-full bg-background/80 hover:bg-background"
              onClick={() => setLightboxImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            {lightboxImage && (
              <img
                src={lightboxImage || "/placeholder.svg"}
                alt="Full size preview"
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
