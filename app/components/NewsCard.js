import Image from "next/image";
import Link from "next/link";


export default function NewsCard({post}){


return(

<div className="shadow rounded overflow-hidden">


<Image
src={post.image}
width={800}
height={500}
alt={post.title}
className="w-full"
/>


<div className="p-5">


<span className="bg-secondaire text-white px-3">
{post.category}
</span>


<h2 className="text-2xl text-primaire font-titre mt-4">
{post.title}
</h2>


<p>
{post.excerpt}
</p>


<p>
Auteur : {post.author}
</p>


<Link
href={`/news/${post.id}`}
className="bg-primaire text-white px-4 py-2 inline-block mt-4"
>
Lire la suite
</Link>


</div>


</div>

);


}