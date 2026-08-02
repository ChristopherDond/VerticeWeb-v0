import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScroll } from "@/components/smooth-scroll"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://verticeportal.com"),
  title: "Vertice — Onde o talento encontra a gestão",
  description:
    "Vertice conecta empreendedores informais que sabem fazer com parceiros estratégicos que sabem gerir — num ambiente acessível, seguro e que educa antes de conectar.",
  applicationName: "Vertice",
  keywords: [
    "Vertice",
    "empreendedorismo",
    "protocolo violeta",
    "conexão verificada",
    "parceiros estratégicos",
    "empreendedoras informais",
  ],
  openGraph: {
    title: "Vertice — Onde o talento encontra a gestão",
    description:
      "Plataforma que conecta empreendedores informais com parceiros estratégicos. Capacitação, segurança e conexão num só lugar.",
    url: "https://verticeportal.com",
    siteName: "Vertice",
    images: [
      {
        url: "/logo-vertice.png",
        width: 1200,
        height: 630,
        alt: "Vertice",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vertice — Onde o talento encontra a gestão",
    description:
      "Plataforma que conecta empreendedores informais com parceiros estratégicos. Capacitação, segurança e conexão num só lugar.",
    images: ["/logo-vertice.png"],
  },
  icons: {
    icon: "/logo-vertice.png",
    apple: "/logo-vertice.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body
        className={`${inter.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  )
}
