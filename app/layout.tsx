import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Inter, Sora, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700", "800"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Vignesh — Java & Spring Boot Backend Developer",
  description:
    "Portfolio of Vignesh, a Java Backend Developer specializing in Spring Boot, Spring Security, JWT Authentication, Hibernate, and MySQL. Open to work and willing to relocate.",
  keywords: [
    "Java Developer",
    "Spring Boot Developer",
    "Backend Engineer",
    "Spring Security",
    "JWT Authentication",
    "Hibernate",
    "MySQL",
    "Vignesh",
  ],
  authors: [{ name: "Vignesh" }],
  generator: "v0.app",
  openGraph: {
    title: "Vignesh — Java & Spring Boot Backend Developer",
    description:
      "Building secure, scalable, and high-performance backend applications with Java and Spring Boot.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f9" },
    { media: "(prefers-color-scheme: dark)", color: "#10141c" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
