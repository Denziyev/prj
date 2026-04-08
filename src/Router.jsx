import {createBrowserRouter} from 'react-router';
import Layout from './layout';
import HomePage from './pages/home';
import BlogPage from './pages/blog';
import BlogDetailPage from './pages/blogDetail';

export const Router = createBrowserRouter([
    {
        path: '/',
        id:'layout',
        element: <Layout/>,
        children: [
            {
                path:'/',
                id:'home',
                element: <HomePage/>
            },
            {
                path:'/blog',
                id:'blog',
                element: <BlogPage/>  
            },
            {
                id:'blogDetail',
                path:'blog/:id',
                element: <BlogDetailPage/>
            }
        ]
    }
]);