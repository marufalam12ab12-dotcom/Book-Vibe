import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,RouterProvider,} from "react-router-dom";
import Home from './Components/home/Home.jsx';
import Root from './Components/root/Root.jsx';
import ListedBooks from './Components/listedBook/ListedBooks.jsx';
import PageToRead from './Components/pagetoRead/PageToRead.jsx';
import BookDetails from './Components/bookDetails/BookDetails.jsx';
const router = createBrowserRouter([
  {
    path:'/',
    element: <Root></Root>,
    children:[{
      path:'/',
      element:<Home></Home>
    },
    {
      path:'/listedBook',
      element:<ListedBooks></ListedBooks>,
      loader: ()=> fetch('/books.json')
    },
    {
      path:'/pageToRead',
      element:<PageToRead></PageToRead>,
      loader: ()=> fetch ('/books.json')
    },
    {
      path:'book/:id',
      element:<BookDetails></BookDetails>,
      loader: ()=> fetch ('/books.json')
    }
  ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
