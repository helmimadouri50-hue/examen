import Link from "next/link";


export default function Hero(){

return(

<section
className="h-[600px] bg-cover bg-center flex items-center justify-center"
style={{
backgroundImage:
"url('https://picsum.photos/1200/600')"
}}
>


<div className="bg-black/50 text-white p-10 rounded-xl text-center">


<h1 className="text-5xl font-titre">
Tunis 24
</h1>


<p className="mt-5 font-corps">
Actualités du développement Web,
IA et nouvelles technologies
</p>



<div className="flex gap-5 justify-center mt-8">


<Link
href="/news"
className="bg-secondaire px-6 py-3 rounded-lg"
>
Lire les Actus
</Link>



<Link
href="/abonnement"
className="bg-primaire px-6 py-3 rounded-lg"
>
S&apos;abonner
</Link>


</div>


</div>


</section>

);

}