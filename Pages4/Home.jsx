import React from 'react'
import Header from '../components4/Header'
import Blogs from '../components4/Blogs'
import Pagination from '../components4/Pagination'

const Home = () => {
  return (
    <div>
    <Header/>
      <div className='mt-[3.5rem]'>
        <Blogs/>
        <Pagination/>
      </div>
    </div>
  )
}

export default Home
