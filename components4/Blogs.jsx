
import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from './Spinner';
import BlogDetails from './BlogDetails';

const Blogs = () => {

    const { posts, loading, page } = useContext(AppContext);

  return (
    <div className='w-11/12 max-w-[670px] py-3.5 ml-[31.8rem] flex flex-col mt-[10px] mb-[4rem] justify-center items-center'>
    {
        loading ? (<div className="h-screen flex items-center justify-center"><Spinner /></div>) : 
        (  
        
                posts.length === 0 ?
            (<div className='min-h-[80vh] w-full flex justify-center items-center'>
               <p className='h-screen w-screen text-[3rem] font-bold items-center justify-center'>No Post Found</p>
            </div>
            ) : 
            (posts.map( (post) => (
                <BlogDetails key={post.id} post={post}/>
             )) )
             
        )
    }
    
    </div>
  )
}

export default Blogs
