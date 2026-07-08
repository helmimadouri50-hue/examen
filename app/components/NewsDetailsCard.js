import Image from "next/image";


export default function NewsDetailsCard({post}){


return(

<div className="shadow rounded p-6">


<Image
src={post.image}
width={800}
height={500}
alt={post.title}
/>


<h1 className="text-4xl text-primaire font-titre mt-5">
{post.title}
</h1>


<p>
{post.content}
</p>


<p>
Catégorie : {post.category}
</p>


<p>
Auteur : {post.author}
</p>


<p>
Date : {post.publishedAt}
</p>


</div>

);


}