import { useEffect,useState } from "react";
import ArticleCard from "../components/ArticleCard";
const API_URL = "http://127.0.0.1:8000/api/articles";
export default function Home(){
    const [articles,setArticles] = useState([]);
    const [loading,setLoading] = useState(true);
    useEffect(()=>{
        fetch(API_URL)
        .then(res =>res.json())
        .then(data=>{
            setArticles(data);
            setLoading(false);
        })
        .catch(err=>{
            console.error(err);
            setLoading(false);
        })

    },[]);
return(
    <div className="container">

<h1>
    BeyondChats Articles
</h1>

{loading&&<p>Loading Articles...</p>}
<div className="grid">

    {articles.map(article=>(
        <ArticleCard key = {article.id} article= {article}></ArticleCard>
    ))}
</div>
    </div>
)}