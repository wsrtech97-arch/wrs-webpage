import "./globals.css";

export const metadata = {
  title: "WSR TECH | Arquitectura + Construcción + BIM",
  description:
    "Estudio de arquitectura y construcción especializado en metodología BIM: diseño, coordinación técnica y gestión integral de obra en Santa Cruz, Bolivia.",
  openGraph: {
    title: "WSR TECH",
    description: "Arquitectura + Construcción + BIM",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
