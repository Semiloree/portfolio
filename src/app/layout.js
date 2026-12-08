import ThemeScript from "@/components/ThemeScript";
import "./globals.css";

export const metadata = {
  title: "Ojo Jesusemilore | Software Engineer | Web Developer | UI/UX Designer",
  description:
    "Portfolio of Ojo Jesusemilore — Software Engineer, Web Developer and UI/UX Designer.",
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="antialiased">
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
