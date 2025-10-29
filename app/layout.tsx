import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"
import { ThemeProvider } from "@/lib/theme-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Roman Taus | UX Product Owner & AI-Assisted Innovator",
  description:
    "Creative Product Owner specializing in UX design and front-end development. Building innovative web applications with AI assistance and original ideas.",
  keywords: [
    "UX Product Owner",
    "AI-assisted web development",
    "Front-end developer",
    "UX design",
    "Product management",
  ],
  authors: [{ name: "Roman Taus" }],
  openGraph: {
    title: "Roman Taus | UX Product Owner & AI-Assisted Innovator",
    description: "Creative Product Owner specializing in UX design and front-end development.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} font-sans antialiased`}>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
