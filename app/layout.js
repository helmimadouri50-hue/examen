import "./globals.css";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";


export const metadata = {
  title:
    "Actualités du développement Web, IA et nouvelles technologies",

  description:
    "TechNews est un site d'actualités consacré au développement Web et à l'intelligence artificielle",
};


export default function RootLayout({ children }) {

  return (
    <html lang="fr">

      <body>

        <NavBar />

        {children}

        <Footer />

      </body>

    </html>
  );
}