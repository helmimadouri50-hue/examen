import { news } from "../../data/news";
import NewsDetailsCard from "../../components/NewsDetailsCard";
import { notFound } from "next/navigation";


export default async function NewsDetailsPage({ params }) {

  const { id } = await params;


  const post = news.find(
    (item) => item.id === Number(id)
  );


  if (!post) {
    notFound();
  }


  return (
    <main className="p-10">

      <NewsDetailsCard post={post} />

    </main>
  );
}