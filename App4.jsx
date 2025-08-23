import React, { useContext, useEffect } from 'react'
import { AppContext } from './context/AppContext';
import { Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import BlogPage from './Pages4/BlogPage';
import Home from './Pages4/Home';
import TagPage from './Pages4/TagPage';
import CategoryPage from './Pages4/CategoryPage';


const App4 = () => {

  const {fetchBlogPosts} = useContext(AppContext);

  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  useEffect( () => {
    const page = searchParams.get("page") ?? 1;

    if(location.pathname.includes("tags")){

      const tag = location.pathname.split("/").at(-1).replaceAll("-", " ");
      fetchBlogPosts( Number(page), tag);
    }

    else if(location.pathname.includes("categories")){

      const category = location.pathname.split("/").at(-1).replaceAll("-", " ");
      fetchBlogPosts(Number(page), category);

    }
    else {
      fetchBlogPosts(Number(page));
    }

  },[location.pathname, location.search]);

  return (
    <Routes>
      <Route path='/' element = {<Home/>}> </Route>
      <Route path='/blog/:blogId' element = {<BlogPage/>}> </Route>
      <Route path='/tags/:tag' element = {<TagPage/>}> </Route>
      <Route path='/categories/:category' element = {<CategoryPage/>}> </Route>    
    </Routes>

  )
}

export default App4
