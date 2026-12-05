import "./globals.css";

export const metadata = {
  title: "LeRegard",
  description: "LeRegard, le journal d'information en ligne",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
