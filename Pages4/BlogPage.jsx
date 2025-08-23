import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { baseUrl } from '../baseUrl';
import BlogDetails from '../components4/BlogDetails';
import Header from '../components4/Header';
import Spinner from '../components4/Spinner';

const BlogPage = () => {
    const newBaseUrl = "https://codehelp-apis.vercel.app/api/";
    const [blog, setBlog] = useState(null);
    const [relatedblogs, setRelatedBlogs] = useState([]);
    const location = useLocation();
    const navigation = useNavigate();
    const {setLoading, loading} = useContext(AppContext);

    const blogId = location.pathname.split("/").at(-1);

    async function fetchRelatedBlogs() {
        setLoading(true);
        let url = `${newBaseUrl}get-blog?blogId=${blogId}`;
        try{
            const res = await fetch(url);
            const data = await res.json();

            setBlog(data.blog);
            setRelatedBlogs(data.relatedBlogs);
        }
        catch(error) {
            setBlog(null);
            setRelatedBlogs([]);
        }
        setLoading(false);
    }

    useEffect( () => {
        if(blogId){
            fetchRelatedBlogs();
        }
    }, [location.pathname] )

  return (
    <div>
      <Header/>
      <div>
    
        <button className='mt-[5.5rem] ml-[31.8rem] border-2 px-4 py-1' onClick={() => navigation(-1)}>back</button>
      </div>
      {
        loading ? (<div className=' h-screen w-screen flex items-center justify-center'><Spinner/></div>) : blog ? (
            <div className='w-11/12 max-w-[670px] py-3.5 ml-[31.8rem] flex flex-col mt-[-25px] mb-[4rem] justify-center items-center'> <BlogDetails post={blog}/>
            <h2 className='ml-[-29.5rem] text-[2rem] font-bold mt-[2rem] translate-y-3'> Related Blogs</h2>
            {
                relatedblogs.map( (post) => (
                    <div key = {post.id}>
                        <BlogDetails post={post}/>
                    </div>
                ))
            }
        </div>): 
        (<div>
            <p>No Blog Found</p>
        </div>)
      }
    </div>
  )
}

export default BlogPage
