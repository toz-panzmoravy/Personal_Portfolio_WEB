"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "cs"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Navigation
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",

    // Hero
    "hero.badge": "UX Product Owner & AI-Assisted Innovator",
    "hero.name": "Roman Taus",
    "hero.description":
      "Building innovative web applications with AI assistance and original ideas. Focused on exceptional UX and staying ahead of trends.",
    "hero.cta.projects": "Explore Projects",
    "hero.cta.contact": "Learn More",

    // About
    "about.title": "About Me",
    "about.description":
      "I'm a passionate Product Owner who creates web applications with AI assistance, but the core concepts and innovations are always my own. I specialize in UX/UI design, front-end development, and product management, with a focus on delivering exceptional user experiences.",
    "about.highlight1.title": "Original Ideas",
    "about.highlight1.desc": "Every innovation starts with creative thinking and unique concepts",
    "about.highlight2.title": "AI-Enhanced",
    "about.highlight2.desc": "Leveraging AI tools to build faster while maintaining quality",
    "about.highlight3.title": "Trend-Aware",
    "about.highlight3.desc": "Staying ahead of industry trends for personal and professional growth",
    "about.highlight4.title": "UX-Focused",
    "about.highlight4.desc": "User-centric design at the core of every product decision",
    "about.journey.title": "My Journey",
    "about.journey1.title": "Product Owner & UX Specialist",
    "about.journey1.desc":
      "Leading product development with a strong focus on user experience and innovative solutions. Combining technical expertise with creative vision to deliver products that users love.",
    "about.journey2.title": "Front-End Development",
    "about.journey2.desc":
      "Proficient in modern web technologies including HTML, CSS, JavaScript, React, and Next.js. Building responsive, accessible, and performant web applications.",
    "about.journey3.title": "AI Integration",
    "about.journey3.desc":
      "Utilizing AI tools like ChatGPT and Midjourney to enhance productivity and prototyping, while ensuring all creative direction and innovation comes from human insight.",

    // Experience
    "experience.title": "Work Experience",
    "experience.description":
      "A timeline of my professional journey, showcasing growth in product ownership, UX design, and front-end development.",
    "experience.achievements": "Key Achievements:",
    "experience.job1.title": "Senior Product Owner",
    "experience.job1.company": "Tech Innovations Inc.",
    "experience.job1.period": "2022 - Present",
    "experience.job1.desc":
      "Leading product strategy and development for multiple web applications. Driving UX improvements and implementing AI-assisted workflows that increased team productivity by 40%.",
    "experience.job1.achievement1": "Launched 3 major product features with 95% user satisfaction",
    "experience.job1.achievement2": "Reduced development time by 30% through AI integration",
    "experience.job1.achievement3": "Led cross-functional team of 8 developers and designers",
    "experience.job2.title": "UX Designer & Front-End Developer",
    "experience.job2.company": "Digital Solutions Ltd.",
    "experience.job2.period": "2020 - 2022",
    "experience.job2.desc":
      "Designed and developed user interfaces for enterprise applications. Established design system and component library used across 5+ products.",
    "experience.job2.achievement1": "Created comprehensive design system with 50+ components",
    "experience.job2.achievement2": "Improved page load times by 60% through optimization",
    "experience.job2.achievement3": "Mentored junior developers in React and UX best practices",
    "experience.job3.title": "Front-End Developer",
    "experience.job3.company": "StartUp Ventures",
    "experience.job3.period": "2018 - 2020",
    "experience.job3.desc":
      "Built responsive web applications using modern JavaScript frameworks. Collaborated with designers to implement pixel-perfect interfaces.",
    "experience.job3.achievement1": "Developed 10+ client projects from concept to deployment",
    "experience.job3.achievement2": "Implemented responsive designs with 100% mobile compatibility",
    "experience.job3.achievement3": "Introduced automated testing reducing bugs by 45%",

    // Projects
    "projects.title": "Featured Projects",
    "projects.description":
      "A showcase of web applications built with original ideas and AI-assisted development. Click any project to see detailed information.",
    "projects.clickDetails": "Click for details",
    "projects.modal.about": "About This Project",
    "projects.modal.features": "Key Features",
    "projects.modal.technologies": "Technologies Used",
    "projects.modal.screenshots": "Screenshots",
    "projects.modal.viewLive": "View Live Demo",
    "projects.modal.viewGithub": "View on GitHub",

    // Skills
    "skills.title": "Skills & Expertise",
    "skills.subtitle": "My Toolkit",
    "skills.description":
      "A comprehensive toolkit combining design, development, and product management skills with a focus on emerging technologies and trends.",
    "skills.cat1": "UX/UI Design",
    "skills.cat2": "Front-End Development",
    "skills.cat3": "AI Integration",
    "skills.cat4": "Product Management",
    "skills.cat5": "Responsive Design",
    "skills.cat6": "Tools & Technologies",
    "skills.trends.title": "Staying Trendy",
    "skills.trends.desc":
      "I actively follow and adopt emerging technologies and design trends to stay ahead in the industry. Here are some areas I'm currently exploring and implementing:",

    // Footer
    "footer.scrollTop": "Back to top",
  },
  cs: {
    // Navigation
    "nav.about": "O mně",
    "nav.experience": "Zkušenosti",
    "nav.projects": "Projekty",
    "nav.skills": "Dovednosti",

    // Hero
    "hero.badge": "UX Product Owner & AI-Asistovaný Inovátor",
    "hero.name": "Roman Taus",
    "hero.description":
      "Vytvářím inovativní webové aplikace s pomocí AI a originálními nápady. Zaměřuji se na výjimečný UX a držím krok s trendy.",
    "hero.cta.projects": "Prozkoumat projekty",
    "hero.cta.contact": "Zjistit více",

    // About
    "about.title": "O mně",
    "about.description":
      "Jsem vášnivý Product Owner, který vytváří webové aplikace s pomocí AI, ale základní koncepty a inovace jsou vždy moje vlastní. Specializuji se na UX/UI design, front-end vývoj a produktové řízení se zaměřením na poskytování výjimečných uživatelských zkušeností.",
    "about.highlight1.title": "Originální nápady",
    "about.highlight1.desc": "Každá inovace začíná kreativním myšlením a unikátními koncepty",
    "about.highlight2.title": "Vylepšeno AI",
    "about.highlight2.desc": "Využívám AI nástroje pro rychlejší vývoj při zachování kvality",
    "about.highlight3.title": "Sledování trendů",
    "about.highlight3.desc": "Držím krok s průmyslovými trendy pro osobní i profesní růst",
    "about.highlight4.title": "Zaměření na UX",
    "about.highlight4.desc": "Uživatelsky orientovaný design je jádrem každého produktového rozhodnutí",
    "about.journey.title": "Má cesta",
    "about.journey1.title": "Product Owner & UX Specialista",
    "about.journey1.desc":
      "Vedu vývoj produktů se silným zaměřením na uživatelskou zkušenost a inovativní řešení. Kombinuji technickou expertízu s kreativní vizí pro vytváření produktů, které uživatelé milují.",
    "about.journey2.title": "Front-End Vývoj",
    "about.journey2.desc":
      "Ovládám moderní webové technologie včetně HTML, CSS, JavaScript, React a Next.js. Vytvářím responzivní, přístupné a výkonné webové aplikace.",
    "about.journey3.title": "Integrace AI",
    "about.journey3.desc":
      "Využívám AI nástroje jako ChatGPT a Midjourney pro zvýšení produktivity a prototypování, přičemž zajišťuji, že veškerá kreativní směřování a inovace pocházejí z lidského vhledu.",

    // Experience
    "experience.title": "Pracovní zkušenosti",
    "experience.description":
      "Časová osa mé profesní cesty ukazující růst v produktovém vlastnictví, UX designu a front-end vývoji.",
    "experience.achievements": "Klíčové úspěchy:",
    "experience.job1.title": "Senior Product Owner",
    "experience.job1.company": "Tech Innovations Inc.",
    "experience.job1.period": "2022 - Současnost",
    "experience.job1.desc":
      "Vedu produktovou strategii a vývoj pro více webových aplikací. Prosazuji vylepšení UX a implementuji AI-asistované pracovní postupy, které zvýšily produktivitu týmu o 40%.",
    "experience.job1.achievement1": "Spustil 3 hlavní produktové funkce s 95% spokojeností uživatelů",
    "experience.job1.achievement2": "Snížil dobu vývoje o 30% prostřednictvím integrace AI",
    "experience.job1.achievement3": "Vedl mezifunkční tým 8 vývojářů a designérů",
    "experience.job2.title": "UX Designer & Front-End Developer",
    "experience.job2.company": "Digital Solutions Ltd.",
    "experience.job2.period": "2020 - 2022",
    "experience.job2.desc":
      "Navrhoval a vyvíjel uživatelská rozhraní pro podnikové aplikace. Vytvořil designový systém a knihovnu komponent používanou napříč 5+ produkty.",
    "experience.job2.achievement1": "Vytvořil komplexní designový systém s 50+ komponentami",
    "experience.job2.achievement2": "Zlepšil dobu načítání stránky o 60% prostřednictvím optimalizace",
    "experience.job2.achievement3": "Mentoroval junior vývojáře v React a UX best practices",
    "experience.job3.title": "Front-End Developer",
    "experience.job3.company": "StartUp Ventures",
    "experience.job3.period": "2018 - 2020",
    "experience.job3.desc":
      "Vytvářel responzivní webové aplikace pomocí moderních JavaScript frameworků. Spolupracoval s designéry na implementaci pixel-perfect rozhraní.",
    "experience.job3.achievement1": "Vyvinul 10+ klientských projektů od konceptu po nasazení",
    "experience.job3.achievement2": "Implementoval responzivní designy se 100% mobilní kompatibilitou",
    "experience.job3.achievement3": "Zavedl automatizované testování snižující chyby o 45%",

    // Projects
    "projects.title": "Vybrané projekty",
    "projects.description":
      "Ukázka webových aplikací vytvořených s originálními nápady a AI-asistovaným vývojem. Klikněte na jakýkoli projekt pro zobrazení detailů.",
    "projects.clickDetails": "Klikněte pro detail",
    "projects.modal.about": "O tomto projektu",
    "projects.modal.features": "Klíčové funkce",
    "projects.modal.technologies": "Použité technologie",
    "projects.modal.screenshots": "Screenshoty",
    "projects.modal.viewLive": "Zobrazit živé demo",
    "projects.modal.viewGithub": "Zobrazit na GitHubu",

    // Skills
    "skills.title": "Dovednosti & Expertíza",
    "skills.subtitle": "Moje Nástroje",
    "skills.description":
      "Komplexní sada nástrojů kombinující design, vývoj a produktové řízení se zaměřením na nové technologie a trendy.",
    "skills.cat1": "UX/UI Design",
    "skills.cat2": "Front-End Vývoj",
    "skills.cat3": "Integrace AI",
    "skills.cat4": "Produktové řízení",
    "skills.cat5": "Responzivní design",
    "skills.cat6": "Nástroje & Technologie",
    "skills.trends.title": "Držím krok s trendy",
    "skills.trends.desc":
      "Aktivně sleduji a přijímám nové technologie a designové trendy, abych zůstal v čele odvětví. Zde jsou oblasti, které aktuálně zkoumám a implementuji:",

    // Footer
    "footer.scrollTop": "Zpět nahoru",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && (saved === "en" || saved === "cs")) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
