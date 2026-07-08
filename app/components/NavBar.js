import Link from "next/link";


export default function NavBar(){

  return(

    <nav className="bg-primaire text-white px-8 py-4 flex justify-between items-center">

      {/* Logo */}
      <Link href="/" className="text-2xl font-titre">
        Tunis 24
      </Link>


      {/* Menu */}
      <ul className="flex gap-6 font-titre">


        <li>
          <Link href="/">
            Accueil
          </Link>
        </li>


        <li>
          <Link href="/news">
            Catalogue
          </Link>
        </li>


        <li>
          <Link href="/abonnement">
            Abonnement
          </Link>
        </li>


        <li>
          <Link href="/contact">
            Contact
          </Link>
        </li>


      </ul>


    </nav>

  );

}