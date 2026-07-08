import {news} from "../data/news";
import NewsList from "../components/NewsList";


export default function NewsPage(){


return(

<main className="p-10">


<h1 className="text-4xl text-primaire font-titre mb-10">
Actualités
</h1>


<NewsList posts={news}/>


</main>

);


}