import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import ErrorPage from './components/ErrorPage/ErrorPage';
import Home from './components/Home/Home';
import Dashboard from './components/Dashboard/Dashboard';
import Products from './components/Products/Products';
import ProductDetails from './components/ProductDetails/ProductDetails';
import About from './components/About/About';
import Terms from './components/Footer/Contacts/terms';
import Privacy from './components/Footer/Contacts/Privacy';
import Affiliate from './components/Footer/Contacts/Affiliate';
import Contact from './components/Footer/Contacts/Contact';
import Root from './components/Root/Root';
import Compares from './components/Compare/Compares';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
          {
            path: '/',
            element: <Products></Products>,
          }
        ]
      },
      {
        path: 'productDetails/:productasin',
        element: <ProductDetails></ProductDetails>,
      },
      {
        path: 'compares/:mcategory',
        element: <Compares></Compares>,
      },
      {
        path: 'dashboard',
        element: <Dashboard></Dashboard>,
        children: [
          {
            path: '/dashboard',
            element: <Products></Products>,
          }
        ]
      },
      {
        path: 'about',
        element: <About></About>,
      },
      {
        path: 'terms-&-conditions',
        element: <Terms></Terms>,
      },
      {
        path: 'privacy-policy',
        element: <Privacy></Privacy>,
      },
      {
        path: 'affiliate-disclosure',
        element: <Affiliate></Affiliate>,
      },
      {
        path: 'contact-us',
        element: <Contact></Contact>,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
