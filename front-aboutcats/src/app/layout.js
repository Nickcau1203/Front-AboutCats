import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Raças de Gatos Mais Populares no Brasil",
  description: "Conheça as 10 raças de gatos mais populares no Brasil, suas características e curiosidades.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <head>
        <meta name="theme-color" content="#f8f9fa" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        style={{
          background: "var(--background)",
          color: "var(--foreground)",
          minHeight: "100vh",
          fontFamily: "var(--font-geist-sans), 'Segoe UI', Arial, Helvetica, sans-serif",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        <header
          style={{
            width: "100%",
            background: "var(--primary)",
            color: "var(--accent)",
            padding: "2rem 0 1rem 0",
            marginBottom: "2rem",
            boxShadow: "0 2px 12px 0 rgba(34,34,59,0.04)",
            textAlign: "center",
            letterSpacing: "2px",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "2.5rem", color: "var(--accent)" }}>
            10 Raças de Gatos Mais Populares no Brasil
          </h1>
          <p style={{ color: "var(--secondary)", marginTop: "0.5rem", fontSize: "1.1rem" }}>
            Conheça as características, curiosidades e fotos das raças mais queridas!
          </p>
        </header>
        <main style={{ minHeight: "80vh" }}>{children}</main>
        <footer
          style={{
            width: "100%",
            background: "var(--accent)",
            color: "var(--foreground)",
            textAlign: "center",
            padding: "1.5rem 0 1rem 0",
            fontSize: "1rem",
            marginTop: "2rem",
            borderTop: "1px solid var(--primary)",
            letterSpacing: "1px",
          }}
        >
          <span>
            &copy; {new Date().getFullYear()} AboutCats • Feito com carinho para amantes de gatos 🐾
          </span>
        </footer>
      </body>
    </html>
  );
}