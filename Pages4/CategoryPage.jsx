import React from 'react'
import {  useLocation, useNavigate } from 'react-router-dom'
import Header from '../components4/Header';
import Pagination from '../components4/Pagination';
import Blogs from '../components4/Blogs';

const CategoryPage = () => {

    const navigation = useNavigate();
    const location = useLocation();
    const category = location.pathname.split("/").at(-1);

  return (
    <div>
    <Header/>
    <div>
        <button className='mt-[5.5rem] ml-[31.8rem] border-2 px-4 py-1' onClick={ () => navigation(-1)}> back </button>
        <h2  className='ml-[31.8rem] mt-[1.5rem] text-[1.7rem] font-bold mb-[-2.5rem]' >
            Blogs on <span>{category}</span>
        </h2>
    </div>
    <Blogs/>
    <Pagination/>
      
    </div>
  )
}

export default CategoryPage
