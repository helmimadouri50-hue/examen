import Link from "next/link";


export default function Footer(){

return(

<footer className="bg-primaire text-white px-8 py-6 mt-10">


<div className="flex flex-col md:flex-row justify-between items-center gap-5">


<p className="font-corps">
Helmi Madouri - Tunis 24 © 2026
</p>



<div className="flex gap-5 font-titre">


<Link href="/">
Accueil
</Link>


<Link href="/news">
Catalogue
</Link>


<Link href="/abonnement">
Abonnement
</Link>


<Link href="/contact">
Contact
</Link>


</div>



<Link
href="/contact"
className="bg-secondaire px-5 py-2 rounded-lg font-titre"
>
Contactez-nous
</Link>



</div>


</footer>

);

}