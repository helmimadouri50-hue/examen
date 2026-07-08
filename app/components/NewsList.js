import NewsCard from "./NewsCard";


export default function NewsList({posts}){


return(

<div className="grid md:grid-cols-3 gap-6">


{
posts.map(post=>(

<NewsCard
key={post.id}
post={post}
/>

))
}


</div>

);


}