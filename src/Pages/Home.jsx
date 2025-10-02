import React, {useState,useEffect} from 'react';
import axios from 'axios';
import NewsCard from '../Components/NewsCard';

const Home = () =>{
    const[articles,setarticles]=useState([]);
    const[loding,setloding]=useState(true);

    useEffect(()=>{
        const fetchNews = async () =>{
            try{
                const res = await axios.get(
                    `https://newsapi.org/v2/top-headlines?country=us&apiKey=198b721ba676420696f19571ea73f573`
                );
                setarticles(res.data.articles);
            }
            catch(err){
                console.error("error fetching news: ",err);
            }
            finally{
                setloding(false);
            }
        };

       fetchNews(); 
    },[]);

    if(loding) return <p className='text-center mt-10'>Loading News....</p>;

    return (
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4'> 
            {articles.map((article, index)=>(
               <NewsCard key={index} article={article} />
            ))}
        </div>
    );
};

export default Home;
