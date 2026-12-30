import "./globals.css";
export const metadata = {
  title: "Habita Bien | Tu hogar, en buenas manos",
  description:
    "Inspección de departamentos y mantenimiento de inmuebles en Lima Metropolitana. Conoce los planes y prepara tu cotización.",
};
export default function Layout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
