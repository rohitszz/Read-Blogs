import React from 'react'
import { NavLink } from 'react-router-dom'

const BlogsDetails = ({post}) => {
    
  return (
    <div className='flex flex-col gap-y-0.5 mt-[2.5rem]'>
       <NavLink to={`/blog/${post.id}`}>
        <span className='font-bold text-[18px] '>{post.title}</span>
       </NavLink>
       <p>
        By
        <span className='italic'> {post.author} </span>
        on {" "}
        <NavLink to={`/categories/${post.category.replaceAll(" ","-" )}`}>
            <span className=' font-medium underline'>{post.category}</span>
        </NavLink>
       </p>
       <p className=' font-sans text-[14.8px]'> Posted on {post.date}</p>
       <p className='mt-[1rem] text-[18px] leading-[25px]'>{post.content}</p>
       <div className='text-[#1044d3] mt-[0.5rem] text-[0.7rem] flex gap-x-2.5 underline font-bold'>
        { post.tags.map( (tag, index) =>(
            <NavLink key={index} to={`/tags/${tag.replaceAll(" ", "-")}`}>
                <span>{`#${tag}`}</span>
            </NavLink>
        ))
        }
       </div>
    </div>
  )
}

export default BlogsDetails
